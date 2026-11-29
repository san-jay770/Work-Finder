import { WebSocketServer, WebSocket } from 'ws';
import http from 'http';
import jwt from 'jsonwebtoken';
import { config } from '../../config/env.js';
import { Logger } from '../../common/logger.js';
import crypto from 'crypto';

interface AuthenticatedSocket extends WebSocket {
  userId?: string;
  role?: string;
  isAlive?: boolean;
}

export class ChatWebSocketGateway {
  private static wss: WebSocketServer | null = null;
  private static userSockets = new Map<string, Set<AuthenticatedSocket>>();

  static initialize(server: http.Server) {
    this.wss = new WebSocketServer({ server, path: '/ws/chat' });

    this.wss.on('connection', (ws: AuthenticatedSocket, req) => {
      // Authenticate via query param ?token=... or header
      const url = new URL(req.url || '', `http://${req.headers.host}`);
      const token = url.searchParams.get('token') || (req.headers['authorization'] || '').replace('Bearer ', '');

      if (!token) {
        ws.close(4001, 'Unauthorized: Missing token');
        return;
      }

      try {
        const payload: any = jwt.verify(token, config.jwt.accessSecret);
        ws.userId = payload.sub;
        ws.role = payload.activeRole;
        ws.isAlive = true;

        if (!this.userSockets.has(ws.userId!)) {
          this.userSockets.set(ws.userId!, new Set());
        }
        this.userSockets.get(ws.userId!)!.add(ws);

        Logger.info(`WebSocket connected: User ${ws.userId} (${ws.role})`);

        ws.on('pong', () => {
          ws.isAlive = true;
        });

        ws.on('message', (raw) => {
          try {
            const data = JSON.parse(raw.toString());
            this.handleMessage(ws, data);
          } catch (e: any) {
            ws.send(JSON.stringify({ type: 'ERROR', message: 'Malformed JSON payload' }));
          }
        });

        ws.on('close', () => {
          if (ws.userId && this.userSockets.has(ws.userId)) {
            this.userSockets.get(ws.userId)!.delete(ws);
            if (this.userSockets.get(ws.userId)!.size === 0) {
              this.userSockets.delete(ws.userId);
            }
          }
          Logger.info(`WebSocket disconnected: User ${ws.userId}`);
        });

        ws.send(JSON.stringify({ type: 'AUTHENTICATED', userId: ws.userId }));
      } catch (err: any) {
        ws.close(4003, 'Forbidden: Invalid or expired token');
      }
    });

    // Heartbeat ping/pong every 30 seconds
    setInterval(() => {
      if (!this.wss) return;
      this.wss.clients.forEach((client: any) => {
        if (!client.isAlive) return client.terminate();
        client.isAlive = false;
        client.ping();
      });
    }, 30000);
  }

  private static handleMessage(senderWs: AuthenticatedSocket, data: any) {
    const { type, conversationId, recipientId, messageText, clientMessageId } = data;

    if (type === 'SEND_MESSAGE') {
      const message = {
        id: crypto.randomUUID(),
        clientMessageId,
        conversationId,
        senderId: senderWs.userId,
        senderRole: senderWs.role,
        messageText,
        sentAt: new Date().toISOString(),
      };

      // Confirm send to sender
      senderWs.send(JSON.stringify({ type: 'MESSAGE_SENT', message }));

      // Deliver to recipient if online
      if (recipientId && this.userSockets.has(recipientId)) {
        this.userSockets.get(recipientId)!.forEach((socket) => {
          if (socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({ type: 'NEW_MESSAGE', message }));
          }
        });
      }
    } else if (type === 'TYPING') {
      if (recipientId && this.userSockets.has(recipientId)) {
        this.userSockets.get(recipientId)!.forEach((socket) => {
          if (socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({ type: 'TYPING', senderId: senderWs.userId, conversationId }));
          }
        });
      }
    }
  }

  static sendToUser(userId: string, payload: any) {
    if (this.userSockets.has(userId)) {
      this.userSockets.get(userId)!.forEach((socket) => {
        if (socket.readyState === WebSocket.OPEN) {
          socket.send(JSON.stringify(payload));
        }
      });
    }
  }
}

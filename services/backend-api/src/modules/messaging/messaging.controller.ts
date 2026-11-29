import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { validateRequest } from '../../common/validation.middleware.js';
import crypto from 'crypto';

export const messagingRouter = Router();

const sendMessageSchema = z.object({
  recipientId: z.string(),
  jobId: z.string().optional(),
  messageText: z.string().min(1),
});

// Mock conversation storage
const CONVERSATIONS = new Map<string, any>();
const MESSAGES = new Map<string, any[]>();

// GET /conversations - List user's active conversations
messagingRouter.get('/', authenticateJwt, async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const userConversations = Array.from(CONVERSATIONS.values()).filter(
    (c) => c.workerId === userId || c.ownerId === userId
  );
  res.status(200).json(userConversations);
});

// GET /conversations/:id/messages - Paginated message history
messagingRouter.get('/:id/messages', authenticateJwt, async (req: Request, res: Response) => {
  const messages = MESSAGES.get(req.params.id) || [];
  res.status(200).json(messages);
});

// POST /conversations - Start or send message in conversation
messagingRouter.post(
  '/',
  authenticateJwt,
  validateRequest({ body: sendMessageSchema }),
  async (req: Request, res: Response) => {
    const { recipientId, jobId, messageText } = req.body;
    const currentUserId = req.user!.id;
    const convId = `conv-${[currentUserId, recipientId].sort().join('-')}`;

    if (!CONVERSATIONS.has(convId)) {
      CONVERSATIONS.set(convId, {
        id: convId,
        workerId: req.user!.activeRole === 'WORKER' ? currentUserId : recipientId,
        ownerId: req.user!.activeRole === 'OWNER' ? currentUserId : recipientId,
        jobId,
        lastMessageText: messageText,
        lastMessageAt: new Date().toISOString(),
      });
      MESSAGES.set(convId, []);
    }

    const message = {
      id: crypto.randomUUID(),
      conversationId: convId,
      senderId: currentUserId,
      senderRole: req.user!.activeRole,
      messageText,
      sentAt: new Date().toISOString(),
    };

    MESSAGES.get(convId)!.push(message);

    const conv = CONVERSATIONS.get(convId);
    conv.lastMessageText = messageText;
    conv.lastMessageAt = message.sentAt;

    res.status(201).json({ success: true, message, conversationId: convId });
  }
);

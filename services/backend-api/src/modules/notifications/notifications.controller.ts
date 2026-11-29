import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { validateRequest } from '../../common/validation.middleware.js';
import crypto from 'crypto';

export const notificationsRouter = Router();

const NOTIFICATIONS = new Map<string, any[]>();
const DEVICE_TOKENS = new Map<string, Set<string>>();

const deviceTokenSchema = z.object({
  deviceToken: z.string().min(5),
  platform: z.enum(['WEB', 'ANDROID', 'IOS']).default('WEB'),
});

// GET /notifications - User notification feed
notificationsRouter.get('/', authenticateJwt, async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const userNotifications = NOTIFICATIONS.get(userId) || [
    {
      id: 'notif-welcome',
      title: 'Welcome to JobNest',
      body: 'Your account is verified. You can now explore opportunities or post jobs.',
      isRead: false,
      createdAt: new Date().toISOString(),
    },
  ];
  res.status(200).json(userNotifications);
});

// PATCH /notifications/:id/read
notificationsRouter.patch('/:id/read', authenticateJwt, async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const notifs = NOTIFICATIONS.get(userId) || [];
  const target = notifs.find((n) => n.id === req.params.id);
  if (target) {
    target.isRead = true;
  }
  res.status(200).json({ success: true, message: 'Notification marked as read' });
});

// POST /notifications/device-token - Register FCM token
notificationsRouter.post(
  '/device-token',
  authenticateJwt,
  validateRequest({ body: deviceTokenSchema }),
  async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const { deviceToken } = req.body;

    if (!DEVICE_TOKENS.has(userId)) {
      DEVICE_TOKENS.set(userId, new Set());
    }
    DEVICE_TOKENS.get(userId)!.add(deviceToken);

    res.status(200).json({ success: true, message: 'Device token registered successfully' });
  }
);

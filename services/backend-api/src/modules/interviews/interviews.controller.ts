import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { requireRole } from '../../common/rbac.guard.js';
import { validateRequest } from '../../common/validation.middleware.js';
import { Repository } from '../../database/repository.js';
import crypto from 'crypto';

export const interviewsRouter = Router();

const scheduleInterviewSchema = z.object({
  applicationId: z.string(),
  scheduledDate: z.string(),
  startTime: z.string(),
  endTime: z.string(),
  interviewMode: z.enum(['IN_PERSON', 'GOOGLE_MEET', 'TELEPHONIC']).default('IN_PERSON'),
  meetingLink: z.string().optional(),
  address: z.string().optional(),
  notes: z.string().optional(),
});

// POST /interviews - Owner schedules interview
interviewsRouter.post(
  '/',
  authenticateJwt,
  requireRole('OWNER'),
  validateRequest({ body: scheduleInterviewSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const interview = {
        id: crypto.randomUUID(),
        ...req.body,
        status: 'SCHEDULED',
        workerResponse: 'PENDING',
        createdAt: new Date().toISOString(),
      };

      await Repository.logAudit(req.user!.id, 'INTERVIEW_SCHEDULED', 'INTERVIEW', interview.id);

      res.status(201).json({
        success: true,
        message: 'Interview scheduled successfully',
        interview,
      });
    } catch (err) {
      next(err);
    }
  }
);

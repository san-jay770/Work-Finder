import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { requireRole } from '../../common/rbac.guard.js';
import { validateRequest } from '../../common/validation.middleware.js';
import { Repository } from '../../database/repository.js';

export const workersRouter = Router();

// Validation Schemas
const updateProfileSchema = z.object({
  educationStatus: z.string().optional(),
  preferredEmploymentType: z.enum(['PART_TIME', 'FULL_TIME']).optional(),
  gender: z.string().optional(),
  bio: z.string().optional(),
  skills: z.array(z.string()).optional(),
  education: z.array(z.any()).optional(),
  experience: z.array(z.any()).optional(),
  preferences: z.any().optional(),
  availability: z.any().optional(),
  locations: z.array(z.any()).optional(),
});

// GET /workers/me - Get full worker profile
workersRouter.get(
  '/me',
  authenticateJwt,
  requireRole('WORKER', 'ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const profile = await Repository.getWorkerProfileByUserId(req.user!.id);
      if (!profile) {
        return res.status(404).json({ statusCode: 404, message: 'Worker profile not initialized' });
      }
      res.status(200).json(profile);
    } catch (err) {
      next(err);
    }
  }
);

// PUT /workers/me/profile - Update worker profile
workersRouter.put(
  '/me/profile',
  authenticateJwt,
  requireRole('WORKER'),
  validateRequest({ body: updateProfileSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const updated = await Repository.saveWorkerProfile({
        ...req.body,
        userId: req.user!.id,
      });
      await Repository.logAudit(req.user!.id, 'WORKER_PROFILE_UPDATED', 'WORKER_PROFILE', updated.id);
      res.status(200).json(updated);
    } catch (err) {
      next(err);
    }
  }
);

// GET /workers/me/applications - View own job applications
workersRouter.get(
  '/me/applications',
  authenticateJwt,
  requireRole('WORKER'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const applications = await Repository.getApplicationsByWorkerId(req.user!.id);
      res.status(200).json(applications);
    } catch (err) {
      next(err);
    }
  }
);

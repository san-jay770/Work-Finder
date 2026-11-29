import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { requireRole } from '../../common/rbac.guard.js';
import { validateRequest } from '../../common/validation.middleware.js';
import { Repository } from '../../database/repository.js';

export const applicationsRouter = Router();

const applyJobSchema = z.object({
  jobId: z.string().min(1),
  coverNote: z.string().optional(),
  contactConsent: z.boolean().default(true),
});

// POST /applications - Worker applies to a job (100% FREE for workers)
applicationsRouter.post(
  '/',
  authenticateJwt,
  requireRole('WORKER'),
  validateRequest({ body: applyJobSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { jobId, coverNote } = req.body;
      const job = await Repository.getJobById(jobId);
      if (!job) {
        return res.status(404).json({ statusCode: 404, message: 'Job not found' });
      }

      if (job.publicationStatus !== 'ACTIVE') {
        return res.status(400).json({ statusCode: 400, message: 'This job is no longer accepting applications' });
      }

      const application = await Repository.applyToJob({
        jobId,
        workerId: req.user!.id,
        businessId: job.businessId,
        coverNote,
      });

      await Repository.logAudit(req.user!.id, 'JOB_APPLICATION_SUBMITTED', 'APPLICATION', application.id);

      res.status(201).json({
        success: true,
        message: 'Application submitted successfully! Free of charge.',
        application,
      });
    } catch (err: any) {
      if (err.message.includes('already applied')) {
        return res.status(409).json({ statusCode: 409, message: err.message });
      }
      next(err);
    }
  }
);

// GET /applications/business/:businessId - Owner views applicants
applicationsRouter.get(
  '/business/:businessId',
  authenticateJwt,
  requireRole('OWNER', 'ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const applications = await Repository.getApplicationsByBusinessId(req.params.businessId);
      res.status(200).json(applications);
    } catch (err) {
      next(err);
    }
  }
);

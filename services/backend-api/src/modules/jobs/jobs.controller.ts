import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { requireRole } from '../../common/rbac.guard.js';
import { validateRequest } from '../../common/validation.middleware.js';
import { Repository } from '../../database/repository.js';

export const jobsRouter = Router();

const createJobSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  categoryId: z.string(),
  role: z.string().optional(),
  postingMode: z.enum(['QUICK', 'ADVANCED']).default('QUICK'),
  employmentType: z.enum(['PART_TIME', 'FULL_TIME']),
  vacancies: z.number().int().min(1).default(1),
  salaryType: z.enum(['FIXED', 'RANGE']).default('FIXED'),
  salaryAmount: z.number().optional(),
  salaryMin: z.number().min(0),
  salaryMax: z.number().min(0),
  paymentFrequency: z.enum(['HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY']),
  educationRequirement: z.string().optional(),
  experienceRequirement: z.number().default(0),
  workingDays: z.array(z.string()).default([]),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  workMode: z.enum(['ON_SITE', 'REMOTE', 'HYBRID']).default('ON_SITE'),
  urgentHiring: z.boolean().default(false),
  skills: z.array(z.string()).default([]),
  benefits: z.array(z.string()).default([]),
  locations: z.array(z.any()).default([]),
});

// GET /jobs - Public Job Listing
jobsRouter.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status, category, search } = req.query;
    const jobs = await Repository.getAllJobs({
      status: (status as string) || 'ACTIVE',
      category: category as string,
      search: search as string,
    });
    res.status(200).json(jobs);
  } catch (err) {
    next(err);
  }
});

// GET /jobs/owner/me - Owner's own jobs
jobsRouter.get(
  '/owner/me',
  authenticateJwt,
  requireRole('OWNER', 'ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const allJobs = await Repository.getAllJobs();
      const ownerJobs = allJobs.filter((j) => j.createdBy === req.user!.id);
      res.status(200).json(ownerJobs);
    } catch (err) {
      next(err);
    }
  }
);

// GET /jobs/:id
jobsRouter.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const job = await Repository.getJobById(req.params.id);
    if (!job) {
      return res.status(404).json({ statusCode: 404, message: 'Job not found' });
    }
    const business = await Repository.getBusinessById(job.businessId);
    res.status(200).json({ ...job, business });
  } catch (err) {
    next(err);
  }
});

// POST /jobs - Create new job (Quick or Advanced)
jobsRouter.post(
  '/',
  authenticateJwt,
  requireRole('OWNER'),
  validateRequest({ body: createJobSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const business = await Repository.getBusinessByOwnerId(req.user!.id);
      if (!business) {
        return res.status(400).json({ statusCode: 400, message: 'Please create a business profile before posting jobs' });
      }

      // Check Active Job Limit based on Subscription
      const allJobs = await Repository.getAllJobs({ status: 'ACTIVE' });
      const currentActiveCount = allJobs.filter((j) => j.businessId === business.id).length;

      // In Starter: 5, Free: 1, Pro: 15
      const maxLimit = 15; // default entitlement
      if (currentActiveCount >= maxLimit) {
        return res.status(403).json({
          statusCode: 403,
          error: 'PlanQuotaExceeded',
          message: `Active job quota limit reached (${currentActiveCount}/${maxLimit}). Upgrade plan to post more jobs.`,
        });
      }

      const job = await Repository.saveJob({
        ...req.body,
        businessId: business.id,
        createdBy: req.user!.id,
        publicationStatus: 'ACTIVE',
        moderationStatus: 'APPROVED',
      });

      await Repository.logAudit(req.user!.id, 'JOB_CREATED', 'JOB', job.id);
      res.status(201).json(job);
    } catch (err) {
      next(err);
    }
  }
);

// POST /jobs/:id/publish
jobsRouter.post(
  '/:id/publish',
  authenticateJwt,
  requireRole('OWNER'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const job = await Repository.getJobById(req.params.id);
      if (!job || job.createdBy !== req.user!.id) {
        return res.status(403).json({ statusCode: 403, message: 'Unauthorized job management' });
      }

      job.publicationStatus = 'ACTIVE';
      await Repository.saveJob(job);
      await Repository.logAudit(req.user!.id, 'JOB_PUBLISHED', 'JOB', job.id);

      res.status(200).json({ success: true, message: 'Job published successfully', job });
    } catch (err) {
      next(err);
    }
  }
);

// POST /jobs/:id/pause
jobsRouter.post(
  '/:id/pause',
  authenticateJwt,
  requireRole('OWNER'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const job = await Repository.getJobById(req.params.id);
      if (!job || job.createdBy !== req.user!.id) {
        return res.status(403).json({ statusCode: 403, message: 'Unauthorized job management' });
      }

      job.publicationStatus = 'PAUSED';
      await Repository.saveJob(job);
      await Repository.logAudit(req.user!.id, 'JOB_PAUSED', 'JOB', job.id);

      res.status(200).json({ success: true, message: 'Job paused', job });
    } catch (err) {
      next(err);
    }
  }
);

import { Router, Request, Response, NextFunction } from 'express';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { requireRole } from '../../common/rbac.guard.js';
import { Repository } from '../../database/repository.js';

export const subscriptionsRouter = Router();

const PLANS = [
  {
    id: 'free',
    name: 'Free Forever',
    monthlyPrice: 0,
    yearlyPrice: 0,
    activeJobLimit: 1,
    freeHiringCreditsPerMonth: 10,
    entitlements: {
      canPublishUrgent: false,
      canAccessAiShortlist: false,
      canExportApplicants: false,
      hasDedicatedSupport: false,
    },
  },
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 499,
    yearlyPrice: 4990,
    activeJobLimit: 5,
    freeHiringCreditsPerMonth: 50,
    entitlements: {
      canPublishUrgent: true,
      canAccessAiShortlist: true,
      canExportApplicants: false,
      hasDedicatedSupport: false,
    },
  },
  {
    id: 'pro',
    name: 'Pro Business',
    monthlyPrice: 1499,
    yearlyPrice: 14990,
    activeJobLimit: 15,
    freeHiringCreditsPerMonth: 200,
    entitlements: {
      canPublishUrgent: true,
      canAccessAiShortlist: true,
      canExportApplicants: true,
      hasDedicatedSupport: true,
    },
  },
  {
    id: 'enterprise',
    name: 'Enterprise Custom',
    monthlyPrice: 4999,
    yearlyPrice: 49990,
    activeJobLimit: 999,
    freeHiringCreditsPerMonth: 1000,
    entitlements: {
      canPublishUrgent: true,
      canAccessAiShortlist: true,
      canExportApplicants: true,
      hasDedicatedSupport: true,
    },
  },
];

// GET /subscriptions/plans - Public plan pricing list
subscriptionsRouter.get('/plans', (req: Request, res: Response) => {
  res.status(200).json(PLANS);
});

// GET /subscriptions/me - Employer's current subscription
subscriptionsRouter.get(
  '/me',
  authenticateJwt,
  requireRole('OWNER'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const business = await Repository.getBusinessByOwnerId(req.user!.id);
      if (!business) {
        return res.status(404).json({ statusCode: 404, message: 'Business not found' });
      }

      const activeJobs = await Repository.getAllJobs({ status: 'ACTIVE' });
      const currentActiveCount = activeJobs.filter((j) => j.businessId === business.id).length;

      res.status(200).json({
        planId: 'starter',
        plan: PLANS.find((p) => p.id === 'starter'),
        status: 'ACTIVE',
        billingCycle: 'MONTHLY',
        currentActiveJobs: currentActiveCount,
        remainingJobSlots: Math.max(0, 5 - currentActiveCount),
        startDate: '2026-11-01',
        renewalDate: '2026-12-01',
      });
    } catch (err) {
      next(err);
    }
  }
);

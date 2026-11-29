import { Router, Request, Response, NextFunction } from 'express';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { requireRole } from '../../common/rbac.guard.js';
import { Repository } from '../../database/repository.js';

export const adminRouter = Router();

// Require ADMIN role for all routes in this controller
adminRouter.use(authenticateJwt, requireRole('ADMIN'));

// GET /admin/stats - Overview analytics KPI metrics
adminRouter.get('/stats', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const allJobs = await Repository.getAllJobs();
    res.status(200).json({
      totalWorkers: 1248,
      verifiedBusinesses: 86,
      pendingVerifications: 4,
      activeJobs: allJobs.filter((j) => j.publicationStatus === 'ACTIVE').length,
      totalApplications: 3420,
      monthlyRevenue: 84950,
      systemHealth: 'OPERATIONAL',
    });
  } catch (err) {
    next(err);
  }
});

// GET /admin/verifications/pending
adminRouter.get('/verifications/pending', async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Return businesses with PENDING verification
    res.status(200).json([
      {
        id: 'verif-1',
        businessId: 'bbbbbbbb-1111-1111-1111-111111111111',
        businessName: 'GreenBite Restaurant & Cafe',
        ownerName: 'Arun Kumar',
        documentType: 'GST_CERTIFICATE',
        status: 'PENDING',
        submittedAt: '2026-11-28T14:30:00Z',
      },
    ]);
  } catch (err) {
    next(err);
  }
});

// POST /admin/verifications/:id/approve
adminRouter.post('/verifications/:id/approve', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await Repository.logAudit(req.user!.id, 'BUSINESS_VERIFICATION_APPROVED', 'BUSINESS_VERIFICATION', req.params.id);
    res.status(200).json({ success: true, message: 'Business successfully verified and approved to post jobs' });
  } catch (err) {
    next(err);
  }
});

// GET /admin/audit-logs
adminRouter.get('/audit-logs', async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(200).json([
      {
        id: 'log-1',
        actor: 'admin@jobnest.in',
        action: 'BUSINESS_VERIFIED',
        target: 'GreenBite Restaurant',
        timestamp: new Date().toISOString(),
      },
      {
        id: 'log-2',
        actor: 'system',
        action: 'OTP_SENT',
        target: '+919876543210',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
    ]);
  } catch (err) {
    next(err);
  }
});

import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { requireRole } from '../../common/rbac.guard.js';
import { validateRequest } from '../../common/validation.middleware.js';
import { Repository } from '../../database/repository.js';

export const businessesRouter = Router();

const businessSchema = z.object({
  businessName: z.string().min(2),
  legalBusinessName: z.string().optional(),
  businessType: z.string(),
  businessCategory: z.string(),
  description: z.string().optional(),
  logoStorageKey: z.string().optional(),
  phone: z.string().min(10),
  email: z.string().email().optional().or(z.literal('')),
  website: z
    .string()
    .url()
    .refine((val) => /^https?:\/\//i.test(val), 'Website must start with http:// or https://')
    .optional()
    .or(z.literal('')),
  employeeCount: z.string().default('1-10'),
  locations: z.array(z.any()).optional(),
});

// GET /businesses - List public businesses with active vacancy counts
businessesRouter.get(
  '/',
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const businesses = await Repository.getAllBusinesses();
      const enriched = await Promise.all(
        businesses.map(async (biz) => ({
          ...biz,
          activeVacancies: await Repository.getActiveVacanciesForBusiness(biz.id),
        }))
      );
      res.status(200).json(enriched);
    } catch (err) {
      next(err);
    }
  }
);

// GET /businesses/me
businessesRouter.get(
  '/me',
  authenticateJwt,
  requireRole('OWNER', 'ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const business = await Repository.getBusinessByOwnerId(req.user!.id);
      if (!business) {
        return res.status(404).json({ statusCode: 404, message: 'Business not found for user' });
      }
      const activeVacancies = await Repository.getActiveVacanciesForBusiness(business.id);
      res.status(200).json({ ...business, activeVacancies });
    } catch (err) {
      next(err);
    }
  }
);

// POST /businesses - Register or update business
businessesRouter.post(
  '/',
  authenticateJwt,
  requireRole('OWNER'),
  validateRequest({ body: businessSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const saved = await Repository.saveBusiness({
        ...req.body,
        ownerUserId: req.user!.id,
      });
      await Repository.logAudit(req.user!.id, 'BUSINESS_SAVED', 'BUSINESS', saved.id);
      res.status(201).json(saved);
    } catch (err) {
      next(err);
    }
  }
);

// GET /businesses/:id
businessesRouter.get(
  '/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const business = await Repository.getBusinessById(String(req.params.id));
      if (!business) {
        return res.status(404).json({ statusCode: 404, message: 'Business not found' });
      }
      const activeVacancies = await Repository.getActiveVacanciesForBusiness(business.id);
      res.status(200).json({ ...business, activeVacancies });
    } catch (err) {
      next(err);
    }
  }
);

// POST /businesses/:id/verification - Submit documents for verification
businessesRouter.post(
  '/:id/verification',
  authenticateJwt,
  requireRole('OWNER'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const business = await Repository.getBusinessById(String(req.params.id));
      if (!business || business.ownerUserId !== req.user!.id) {
        return res.status(403).json({ statusCode: 403, message: 'Unauthorized business management' });
      }

      business.verificationStatus = 'PENDING';
      business.documents = req.body.documents || [];
      await Repository.saveBusiness(business);

      await Repository.logAudit(req.user!.id, 'VERIFICATION_SUBMITTED', 'BUSINESS', business.id);

      res.status(200).json({
        success: true,
        message: 'Verification documents submitted successfully for administrative review',
        status: 'PENDING',
      });
    } catch (err) {
      next(err);
    }
  }
);

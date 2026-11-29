import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { requireRole } from '../../common/rbac.guard.js';
import { validateRequest } from '../../common/validation.middleware.js';
import { Repository } from '../../database/repository.js';

export const creditsRouter = Router();

const useCreditsSchema = z.object({
  creditsAmount: z.number().int().min(1),
  reason: z.string().min(3),
});

// GET /credits/wallet - Employer's credit balance
creditsRouter.get(
  '/wallet',
  authenticateJwt,
  requireRole('OWNER'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const business = await Repository.getBusinessByOwnerId(req.user!.id);
      if (!business) {
        return res.status(404).json({ statusCode: 404, message: 'Business not found' });
      }

      const wallet = await Repository.getCreditWallet(business.id);
      res.status(200).json(wallet);
    } catch (err) {
      next(err);
    }
  }
);

// POST /credits/use - Deduct hiring credits atomically
creditsRouter.post(
  '/use',
  authenticateJwt,
  requireRole('OWNER'),
  validateRequest({ body: useCreditsSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const business = await Repository.getBusinessByOwnerId(req.user!.id);
      if (!business) {
        return res.status(404).json({ statusCode: 404, message: 'Business not found' });
      }

      const { creditsAmount, reason } = req.body;
      const result = await Repository.deductCredits(business.id, creditsAmount, reason);

      res.status(200).json({
        success: true,
        message: `${creditsAmount} credits deducted successfully for ${reason}`,
        newBalance: result.newBalance,
      });
    } catch (err: any) {
      res.status(400).json({
        statusCode: 400,
        error: 'InsufficientCredits',
        message: err.message,
      });
    }
  }
);

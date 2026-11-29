import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { AuthService } from './auth.service.js';
import { validateRequest } from '../../common/validation.middleware.js';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { rateLimit } from '../../common/rate-limiter.js';
import { Repository } from '../../database/repository.js';

export const authRouter = Router();

// Validation Schemas
const sendOtpSchema = z.object({
  phoneNumber: z.string().min(10, 'Valid 10-digit mobile number required'),
  purpose: z.string().optional(),
});

const verifyOtpSchema = z.object({
  phoneNumber: z.string().min(10),
  code: z.string().length(6, 'OTP must be 6 digits'),
  role: z.enum(['WORKER', 'OWNER']).default('WORKER'),
  fullName: z.string().optional(),
});

const refreshTokenSchema = z.object({
  refreshToken: z.string().min(10),
});

// POST /auth/otp/send (Rate limited: 5 requests per 10 minutes)
authRouter.post(
  '/otp/send',
  rateLimit({ windowMs: 10 * 60 * 1000, max: 5, message: 'Too many OTP requests. Please wait.' }),
  validateRequest({ body: sendOtpSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { phoneNumber, purpose } = req.body;
      const result = await AuthService.sendOtp(phoneNumber, purpose);
      res.status(200).json(result);
    } catch (err: any) {
      next(err);
    }
  }
);

// POST /auth/otp/verify
authRouter.post(
  '/otp/verify',
  rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: 'Too many verification attempts' }),
  validateRequest({ body: verifyOtpSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { phoneNumber, code, role, fullName } = req.body;
      const result = await AuthService.verifyOtp(phoneNumber, code, role, fullName);
      res.status(200).json(result);
    } catch (err: any) {
      res.status(400).json({
        statusCode: 400,
        error: 'VerificationFailed',
        message: err.message,
      });
    }
  }
);

// POST /auth/refresh
authRouter.post(
  '/refresh',
  validateRequest({ body: refreshTokenSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { refreshToken } = req.body;
      const tokens = await AuthService.refreshToken(refreshToken);
      res.status(200).json(tokens);
    } catch (err: any) {
      res.status(401).json({
        statusCode: 401,
        error: 'Unauthorized',
        message: err.message,
      });
    }
  }
);

// POST /auth/logout
authRouter.post('/logout', authenticateJwt, async (req: Request, res: Response) => {
  if (req.user) {
    await Repository.logAudit(req.user.id, 'USER_LOGOUT', 'AUTH_SESSION', req.user.id);
  }
  res.status(200).json({ success: true, message: 'Successfully logged out' });
});

// GET /auth/me
authRouter.get('/me', authenticateJwt, async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ statusCode: 401, message: 'Unauthorized' });
  }

  const user = await Repository.findUserById(req.user.id);
  if (!user) {
    return res.status(404).json({ statusCode: 404, message: 'User not found' });
  }

  let profileData = null;
  if (req.user.activeRole === 'WORKER') {
    profileData = await Repository.getWorkerProfileByUserId(user.id);
  } else if (req.user.activeRole === 'OWNER') {
    profileData = await Repository.getBusinessByOwnerId(user.id);
  }

  res.status(200).json({
    user,
    activeRole: req.user.activeRole,
    profile: profileData,
  });
});

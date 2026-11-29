import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { Repository } from '../database/repository.js';

export interface AuthenticatedUser {
  id: string;
  mobile: string;
  fullName: string;
  roles: ('WORKER' | 'OWNER' | 'ADMIN')[];
  activeRole: 'WORKER' | 'OWNER' | 'ADMIN';
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
      correlationId?: string;
    }
  }
}

export const authenticateJwt = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        statusCode: 401,
        error: 'Unauthorized',
        message: 'Authentication token missing or malformed',
      });
    }

    const token = authHeader.split(' ')[1];
    let payload: any;
    try {
      payload = jwt.verify(token, config.jwt.accessSecret);
    } catch (err: any) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
          statusCode: 401,
          error: 'TokenExpired',
          message: 'Access token expired. Please refresh session.',
        });
      }
      return res.status(401).json({
        statusCode: 401,
        error: 'InvalidToken',
        message: 'Invalid authentication credentials',
      });
    }

    // Load user record to confirm active status
    const user = await Repository.findUserById(payload.sub);
    if (!user || !user.isActive || user.accountStatus !== 'ACTIVE') {
      return res.status(403).json({
        statusCode: 403,
        error: 'Forbidden',
        message: 'User account is suspended or no longer active',
      });
    }

    req.user = {
      id: user.id,
      mobile: user.mobile,
      fullName: user.fullName,
      roles: user.roles,
      activeRole: payload.activeRole || user.roles[0],
    };

    next();
  } catch (error: any) {
    return res.status(500).json({
      statusCode: 500,
      error: 'InternalServerError',
      message: 'Failed to authenticate request',
    });
  }
};

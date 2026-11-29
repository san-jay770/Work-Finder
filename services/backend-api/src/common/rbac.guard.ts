import { Request, Response, NextFunction } from 'express';
import { Repository } from '../database/repository.js';

export const requireRole = (...allowedRoles: ('WORKER' | 'OWNER' | 'ADMIN')[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        statusCode: 401,
        error: 'Unauthorized',
        message: 'Authentication required for this operation',
      });
    }

    const hasRole = allowedRoles.some((role) => req.user?.roles.includes(role));
    if (!hasRole) {
      return res.status(403).json({
        statusCode: 403,
        error: 'Forbidden',
        message: `Insufficient permissions. Required roles: ${allowedRoles.join(', ')}`,
      });
    }

    next();
  };
};

export const requireBusinessOwner = async (req: Request, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({ statusCode: 401, error: 'Unauthorized', message: 'Authentication required' });
  }

  // Admins bypass business ownership
  if (req.user.roles.includes('ADMIN')) {
    return next();
  }

  const businessId = req.params.businessId || req.body.businessId;
  if (!businessId) {
    return res.status(400).json({ statusCode: 400, error: 'BadRequest', message: 'Missing business identifier' });
  }

  const business = await Repository.getBusinessById(businessId);
  if (!business) {
    return res.status(404).json({ statusCode: 404, error: 'NotFound', message: 'Business not found' });
  }

  if (business.ownerUserId !== req.user.id) {
    return res.status(403).json({
      statusCode: 403,
      error: 'Forbidden',
      message: 'You are not authorized to manage this business',
    });
  }

  next();
};

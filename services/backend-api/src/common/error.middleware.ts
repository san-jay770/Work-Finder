import { Request, Response, NextFunction } from 'express';
import { Logger } from './logger.js';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  const correlationId = req.correlationId || req.headers['x-correlation-id'] || 'system';
  const statusCode = err.status || err.statusCode || 500;
  const message = err.message || 'Internal server error occurred';

  Logger.error(`API Error [${req.method} ${req.originalUrl}]`, err, {
    statusCode,
    correlationId,
    userId: req.user?.id,
  });

  res.status(statusCode).json({
    statusCode,
    error: err.name || 'Error',
    message,
    correlationId,
    timestamp: new Date().toISOString(),
  });
};

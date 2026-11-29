import { Request, Response, NextFunction } from 'express';

interface RateLimitStore {
  count: number;
  resetAt: number;
}

const stores = new Map<string, RateLimitStore>();

export const rateLimit = (options: { windowMs: number; max: number; message?: string }) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const key = `${req.path}:${ip}`;
    const now = Date.now();

    const record = stores.get(key);

    if (!record || now > record.resetAt) {
      stores.set(key, { count: 1, resetAt: now + options.windowMs });
      return next();
    }

    if (record.count >= options.max) {
      const retryAfter = Math.ceil((record.resetAt - now) / 1000);
      res.setHeader('Retry-After', retryAfter);
      return res.status(429).json({
        statusCode: 429,
        error: 'TooManyRequests',
        message: options.message || 'Too many requests, please try again later',
        retryAfterSeconds: retryAfter,
      });
    }

    record.count += 1;
    next();
  };
};

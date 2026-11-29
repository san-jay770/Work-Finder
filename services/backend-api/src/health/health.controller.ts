import { Router, Request, Response } from 'express';
import { DatabaseService } from '../database/connection.js';
import { config } from '../config/env.js';

export const healthRouter = Router();

// GET /health - Basic liveness probe
healthRouter.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ONLINE',
    service: 'Work Finder Core API',
    version: '1.0.0',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// GET /health/live - Kubernetes liveness check
healthRouter.get('/live', (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP' });
});

// GET /health/ready - Comprehensive readiness check
healthRouter.get('/ready', async (req: Request, res: Response) => {
  const dbConnected = DatabaseService.isDbConnected();
  const postGis = DatabaseService.isPostGisAvailable();

  let aiServiceAvailable = false;
  try {
    const aiRes = await fetch(`${config.ai.serviceUrl}/health`, { signal: AbortSignal.timeout(1000) });
    aiServiceAvailable = aiRes.ok;
  } catch {
    aiServiceAvailable = false;
  }

  const checks = {
    database: {
      status: dbConnected ? 'UP' : 'OFFLINE_USING_MEMORY_STORE',
      postGis: postGis ? 'ENABLED' : 'DISABLED_USING_HAVERSINE',
    },
    aiService: {
      status: aiServiceAvailable ? 'CONNECTED' : 'LOCAL_AI_FALLBACK_ACTIVE',
      url: config.ai.serviceUrl,
    },
    smsProvider: {
      provider: config.sms.provider,
      status: config.sms.apiKey ? 'CONFIGURED' : 'DEVELOPMENT_MOCK_ACTIVE',
    },
    paymentGateway: {
      provider: config.payment.provider,
      status: config.payment.keyId ? 'CONFIGURED' : 'DEMO_GATEWAY_ACTIVE',
    },
    storage: {
      provider: config.storage.provider,
      bucket: config.storage.bucket,
      status: 'OPERATIONAL',
    },
  };

  res.status(200).json({
    status: 'READY',
    environment: config.env,
    timestamp: new Date().toISOString(),
    checks,
  });
});

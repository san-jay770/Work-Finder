import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import http from 'http';
import { config } from './config/env.js';
import { Logger } from './common/logger.js';
import { DatabaseService } from './database/connection.js';
import { errorHandler } from './common/error.middleware.js';

// Module Routers
import { authRouter } from './modules/auth/auth.controller.js';
import { workersRouter } from './modules/workers/workers.controller.js';
import { businessesRouter } from './modules/businesses/businesses.controller.js';
import { jobsRouter } from './modules/jobs/jobs.controller.js';
import { discoveryRouter } from './modules/discovery/discovery.controller.js';
import { applicationsRouter } from './modules/applications/applications.controller.js';
import { interviewsRouter } from './modules/interviews/interviews.controller.js';
import { messagingRouter } from './modules/messaging/messaging.controller.js';
import { ChatWebSocketGateway } from './modules/messaging/chat.gateway.js';
import { notificationsRouter } from './modules/notifications/notifications.controller.js';
import { uploadsRouter } from './modules/uploads/uploads.controller.js';
import { paymentsRouter } from './modules/payments/payments.controller.js';
import { subscriptionsRouter } from './modules/subscriptions/subscriptions.controller.js';
import { creditsRouter } from './modules/credits/credits.controller.js';
import { aiIntegrationRouter } from './modules/ai-integration/ai.controller.js';
import { adminRouter } from './modules/admin/admin.controller.js';
import { healthRouter } from './health/health.controller.js';
import { swaggerRouter } from './openapi/swagger.ts';

const app = express();
const server = http.createServer(app);

// Global Middleware
app.use(cors({
  origin: [config.webOrigin, 'http://localhost:3000', 'http://localhost:5173'],
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));

// Correlation ID & Request Logging Middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  req.correlationId = (req.headers['x-correlation-id'] as string) || `req_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  res.setHeader('x-correlation-id', req.correlationId);

  const start = Date.now();
  res.on('finish', () => {
    Logger.info(`${req.method} ${req.originalUrl} [${res.statusCode}] - ${Date.now() - start}ms`, {
      correlationId: req.correlationId,
      status: res.statusCode,
      ip: req.ip,
    });
  });
  next();
});

// Mount Routes
app.use('/health', healthRouter);
app.use('/api-docs', swaggerRouter);
app.use('/auth', authRouter);
app.use('/workers', workersRouter);
app.use('/businesses', businessesRouter);
app.use('/jobs', jobsRouter);
app.use('/discovery', discoveryRouter);
app.use('/applications', applicationsRouter);
app.use('/interviews', interviewsRouter);
app.use('/conversations', messagingRouter);
app.use('/notifications', notificationsRouter);
app.use('/uploads', uploadsRouter);
app.use('/payments', paymentsRouter);
app.use('/subscriptions', subscriptionsRouter);
app.use('/credits', creditsRouter);
app.use('/ai', aiIntegrationRouter);
app.use('/admin', adminRouter);

// Root Welcome Route
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Welcome to Work Finder Core Enterprise API',
    version: '1.0.0',
    documentation: '/api-docs',
    health: '/health/ready',
    environment: config.env,
  });
});

// Global Error Handler
app.use(errorHandler);

// Initialize Database & WebSocket Server
async function startServer() {
  await DatabaseService.initialize();
  ChatWebSocketGateway.initialize(server);

  server.listen(config.port, () => {
    Logger.info(`Work Finder Core Backend API running on port ${config.port} [${config.env}]`);
    Logger.info(`OpenAPI Documentation available at: http://localhost:${config.port}/api-docs`);
    Logger.info(`WebSocket Gateway available at: ws://localhost:${config.port}/ws/chat`);
  });
}

startServer();

export { app, server };

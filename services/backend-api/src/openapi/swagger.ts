import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';

export const swaggerRouter = Router();

export const openApiSpec = {
  openapi: '3.0.0',
  info: {
    title: 'JobNest Enterprise Marketplace API',
    version: '1.0.0',
    description:
      'Production REST API for JobNest: connecting workers and verified business owners across Tamil Nadu and pan-India with geospatial job discovery, real-time messaging, AI matching, and subscription monetization.',
    contact: {
      name: 'JobNest Architecture Team',
      email: 'engineering@jobnest.in',
    },
  },
  servers: [
    { url: 'http://localhost:4000', description: 'Local Development Server' },
    { url: 'https://api.jobnest.in', description: 'Production Gateway' },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter your short-lived access JWT token',
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          mobile: { type: 'string', example: '+919876543210' },
          fullName: { type: 'string', example: 'Sanjay Kumar' },
          roles: { type: 'array', items: { type: 'string', enum: ['WORKER', 'OWNER', 'ADMIN'] } },
        },
      },
      Job: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          title: { type: 'string', example: 'Cafe Counter Service & Barista' },
          description: { type: 'string' },
          categoryId: { type: 'string', example: 'RESTAURANT' },
          employmentType: { type: 'string', enum: ['PART_TIME', 'FULL_TIME'] },
          salaryMin: { type: 'number', example: 350 },
          salaryMax: { type: 'number', example: 350 },
          paymentFrequency: { type: 'string', enum: ['DAILY', 'MONTHLY'] },
          workMode: { type: 'string', enum: ['ON_SITE', 'REMOTE', 'HYBRID'] },
          publicationStatus: { type: 'string', enum: ['ACTIVE', 'PAUSED', 'CLOSED'] },
        },
      },
      Application: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          jobId: { type: 'string' },
          workerId: { type: 'string' },
          status: { type: 'string', enum: ['APPLIED', 'VIEWED', 'SHORTLISTED', 'INTERVIEW', 'SELECTED', 'REJECTED'] },
          appliedAt: { type: 'string', format: 'date-time' },
        },
      },
    },
  },
  paths: {
    '/health': {
      get: {
        summary: 'Health check probe',
        tags: ['Health'],
        responses: { 200: { description: 'API is online' } },
      },
    },
    '/health/ready': {
      get: {
        summary: 'Readiness check for PostgreSQL, PostGIS, Redis & AI',
        tags: ['Health'],
        responses: { 200: { description: 'Subsystem readiness report' } },
      },
    },
    '/auth/otp/send': {
      post: {
        summary: 'Send cryptographically secure 6-digit OTP code to mobile number',
        tags: ['Authentication'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['phoneNumber'],
                properties: {
                  phoneNumber: { type: 'string', example: '+919876543210' },
                  purpose: { type: 'string', example: 'LOGIN' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'OTP dispatched successfully' },
          429: { description: 'Rate limit exceeded' },
        },
      },
    },
    '/auth/otp/verify': {
      post: {
        summary: 'Verify OTP code and issue JWT Access Token + Refresh Token',
        tags: ['Authentication'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['phoneNumber', 'code'],
                properties: {
                  phoneNumber: { type: 'string', example: '+919876543210' },
                  code: { type: 'string', example: '123456' },
                  role: { type: 'string', enum: ['WORKER', 'OWNER'], default: 'WORKER' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Authentication successful. Returns tokens and user.' },
          400: { description: 'Invalid or expired OTP' },
        },
      },
    },
    '/auth/me': {
      get: {
        summary: 'Get currently authenticated user identity and active profile',
        tags: ['Authentication'],
        security: [{ BearerAuth: [] }],
        responses: { 200: { description: 'User profile details' } },
      },
    },
    '/discovery/nearby': {
      get: {
        summary: 'PostGIS / Haversine geospatial nearby job search',
        tags: ['Discovery'],
        parameters: [
          { name: 'lat', in: 'query', schema: { type: 'number' }, example: 11.4589 },
          { name: 'lon', in: 'query', schema: { type: 'number' }, example: 78.1882 },
          { name: 'radiusKm', in: 'query', schema: { type: 'number' }, example: 10 },
          { name: 'city', in: 'query', schema: { type: 'string' }, example: 'Rasipuram' },
        ],
        responses: { 200: { description: 'Matching nearby jobs with distance in km' } },
      },
    },
    '/jobs': {
      get: {
        summary: 'List active jobs with optional filters',
        tags: ['Jobs'],
        responses: { 200: { description: 'List of jobs' } },
      },
      post: {
        summary: 'Post a new job (Requires OWNER role & active subscription quota)',
        tags: ['Jobs'],
        security: [{ BearerAuth: [] }],
        responses: { 201: { description: 'Job created' } },
      },
    },
    '/applications': {
      post: {
        summary: 'Submit worker application (100% Free guarantee for workers)',
        tags: ['Applications'],
        security: [{ BearerAuth: [] }],
        responses: { 201: { description: 'Application submitted successfully' } },
      },
    },
    '/payments/orders': {
      post: {
        summary: 'Create backend order with GST tax breakdown and coupon discount',
        tags: ['Monetization'],
        security: [{ BearerAuth: [] }],
        responses: { 201: { description: 'Order created with payment gateway reference' } },
      },
    },
    '/payments/verify': {
      post: {
        summary: 'Server-side cryptographic payment verification & atomic entitlement activation',
        tags: ['Monetization'],
        security: [{ BearerAuth: [] }],
        responses: { 200: { description: 'Entitlement activated' } },
      },
    },
  },
};

swaggerRouter.use('/', swaggerUi.serve, swaggerUi.setup(openApiSpec));

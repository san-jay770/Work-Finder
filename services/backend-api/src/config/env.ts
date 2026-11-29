import dotenv from 'dotenv';
dotenv.config();

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '4000', 10),
  webOrigin: process.env.WEB_ORIGIN || 'http://localhost:3000',
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:4000',
  databaseUrl: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/jobnest_db',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || 'jobnest_super_secure_access_secret_2026',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'jobnest_super_secure_refresh_secret_2026',
    accessExpiry: '1h',
    refreshExpiry: '7d',
  },
  sms: {
    provider: process.env.SMS_PROVIDER || 'MOCK', // MOCK, FAST2SMS, TWILIO, MSG91
    apiKey: process.env.SMS_PROVIDER_API_KEY || '',
    senderId: process.env.SMS_PROVIDER_SENDER_ID || 'JOBNST',
    templateId: process.env.SMS_PROVIDER_TEMPLATE_ID || '',
  },
  storage: {
    provider: process.env.STORAGE_PROVIDER || 'LOCAL_SECURE', // LOCAL_SECURE, S3
    endpoint: process.env.STORAGE_ENDPOINT || '',
    bucket: process.env.STORAGE_BUCKET || 'jobnest-private-storage',
    accessKey: process.env.STORAGE_ACCESS_KEY || '',
    secretKey: process.env.STORAGE_SECRET_KEY || '',
  },
  payment: {
    provider: process.env.PAYMENT_PROVIDER || 'DEMO_GATEWAY', // DEMO_GATEWAY, RAZORPAY
    keyId: process.env.PAYMENT_KEY_ID || '',
    keySecret: process.env.PAYMENT_KEY_SECRET || '',
    webhookSecret: process.env.PAYMENT_WEBHOOK_SECRET || '',
  },
  ai: {
    provider: process.env.AI_PROVIDER || 'FASTAPI_OR_MOCK',
    serviceUrl: process.env.AI_SERVICE_URL || 'http://localhost:8000',
    apiKey: process.env.AI_PROVIDER_API_KEY || '',
  },
  fcm: {
    projectId: process.env.FCM_PROJECT_ID || '',
    serviceAccountPath: process.env.FCM_SERVICE_ACCOUNT_PATH || '',
  },
};

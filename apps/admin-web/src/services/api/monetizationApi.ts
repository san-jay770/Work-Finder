import { ApiClient } from './apiClient';

export const monetizationApi = {
  getPlans: async () => {
    return await ApiClient.get('/subscriptions/plans');
  },

  getMySubscription: async () => {
    return await ApiClient.get('/subscriptions/me');
  },

  createOrder: async (data: {
    businessId: string;
    purchaseType: 'SUBSCRIPTION' | 'FEATURED_JOB' | 'CREDITS';
    subtotalAmount: number;
    couponCode?: string;
    metadata?: any;
  }) => {
    return await ApiClient.post('/payments/orders', data);
  },

  verifyPayment: async (data: {
    orderId: string;
    paymentId: string;
    signature: string;
    purchaseType: 'SUBSCRIPTION' | 'FEATURED_JOB' | 'CREDITS';
    planId?: string;
    creditsAmount?: number;
    jobId?: string;
    packageId?: string;
  }) => {
    return await ApiClient.post('/payments/verify', data);
  },

  getWallet: async () => {
    return await ApiClient.get('/credits/wallet');
  },

  useCredits: async (data: { creditsAmount: number; reason: string }) => {
    return await ApiClient.post('/credits/use', data);
  },
};

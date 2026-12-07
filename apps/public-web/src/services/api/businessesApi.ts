import { ApiClient } from './apiClient';

export const businessesApi = {
  getAllBusinesses: async (): Promise<any[]> => {
    return await ApiClient.get('/businesses');
  },

  getMyBusiness: async (): Promise<any> => {
    return await ApiClient.get('/businesses/me');
  },

  getBusinessById: async (businessId: string): Promise<any> => {
    return await ApiClient.get(`/businesses/${businessId}`);
  },

  saveBusiness: async (payload: any): Promise<any> => {
    return await ApiClient.post('/businesses', payload);
  },
};

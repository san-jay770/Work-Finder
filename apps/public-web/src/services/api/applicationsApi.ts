import { ApiClient } from './apiClient';

export const applicationsApi = {
  applyToJob: async (data: { jobId: string; coverNote?: string; contactConsent?: boolean }) => {
    return await ApiClient.post('/applications', data);
  },

  getMyApplications: async () => {
    return await ApiClient.get('/workers/me/applications');
  },

  getBusinessApplications: async (businessId: string) => {
    return await ApiClient.get(`/applications/business/${businessId}`);
  },
};

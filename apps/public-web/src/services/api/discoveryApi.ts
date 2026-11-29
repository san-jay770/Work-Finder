import { ApiClient } from './apiClient';

export const discoveryApi = {
  getNearbyJobs: async (params: { lat?: number; lon?: number; radiusKm?: number; city?: string }) => {
    return await ApiClient.get('/discovery/nearby', params);
  },

  searchJobs: async (params: { q?: string; category?: string; employmentType?: string; minSalary?: number; maxSalary?: number }) => {
    return await ApiClient.get('/discovery/search', params);
  },
};

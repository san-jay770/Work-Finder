import { ApiClient } from './apiClient';

export const jobsApi = {
  getAllJobs: async (params?: { category?: string; search?: string; status?: string }): Promise<any[]> => {
    return await ApiClient.get('/jobs', params);
  },

  getJobById: async (jobId: string): Promise<any> => {
    return await ApiClient.get(`/jobs/${jobId}`);
  },

  getOwnerJobs: async (): Promise<any[]> => {
    return await ApiClient.get('/jobs/owner/me');
  },

  createJob: async (jobData: any): Promise<any> => {
    return await ApiClient.post('/jobs', jobData);
  },

  publishJob: async (jobId: string): Promise<any> => {
    return await ApiClient.post(`/jobs/${jobId}/publish`);
  },

  pauseJob: async (jobId: string): Promise<any> => {
    return await ApiClient.post(`/jobs/${jobId}/pause`);
  },
};

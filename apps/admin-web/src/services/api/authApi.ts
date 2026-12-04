import { ApiClient } from './apiClient';

export interface SendOtpResponse {
  success: boolean;
  message: string;
  cooldownSeconds: number;
}

export interface VerifyOtpResponse {
  user: {
    id: string;
    mobile: string;
    fullName: string;
    roles: string[];
    activeRole: string;
  };
  accessToken: string;
  refreshToken: string;
  isNewUser: boolean;
}

export const authApi = {
  sendOtp: async (phoneNumber: string, purpose: string = 'LOGIN'): Promise<SendOtpResponse> => {
    return await ApiClient.post<SendOtpResponse>('/auth/otp/send', { phoneNumber, purpose });
  },

  verifyOtp: async (
    phoneNumber: string,
    code: string,
    role: 'WORKER' | 'OWNER' = 'WORKER',
    fullName?: string
  ): Promise<VerifyOtpResponse> => {
    const result = await ApiClient.post<VerifyOtpResponse>('/auth/otp/verify', {
      phoneNumber,
      code,
      role,
      fullName,
    });
    ApiClient.setToken(result.accessToken);
    sessionStorage.setItem('jobnest_refresh_token', result.refreshToken);
    return result;
  },

  getMe: async (): Promise<any> => {
    return await ApiClient.get('/auth/me');
  },

  logout: async (): Promise<void> => {
    try {
      await ApiClient.post('/auth/logout');
    } finally {
      ApiClient.setToken(null);
      sessionStorage.removeItem('jobnest_refresh_token');
    }
  },
};

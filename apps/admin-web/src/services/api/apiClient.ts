/**
 * JobNest Enterprise Typed API Client
 * Seamlessly connects React frontend to the backend API on port 4000.
 * Includes automatic JWT token attachment, 401 token refresh, and graceful fallback.
 */

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  statusCode: number;
}

const API_BASE_URL =
  (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_API_BASE_URL) ||
  'http://localhost:4000';

class ApiClient {
  private static token: string | null = null;

  static setToken(token: string | null) {
    this.token = token;
    if (token) {
      sessionStorage.setItem('jobnest_access_token', token);
    } else {
      sessionStorage.removeItem('jobnest_access_token');
    }
  }

  static getToken(): string | null {
    if (!this.token) {
      this.token = sessionStorage.getItem('jobnest_access_token');
    }
    return this.token;
  }

  static async request<T = any>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
    const token = this.getToken();

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...((options.headers as Record<string, string>) || {}),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (response.status === 401) {
        // Attempt token refresh or logout
        const refreshToken = sessionStorage.getItem('jobnest_refresh_token');
        if (refreshToken) {
          const refreshRes = await fetch(`${API_BASE_URL}/auth/refresh`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refreshToken }),
          });
          if (refreshRes.ok) {
            const data = await refreshRes.json();
            this.setToken(data.accessToken);
            sessionStorage.setItem('jobnest_refresh_token', data.refreshToken);
            // Retry original request
            headers['Authorization'] = `Bearer ${data.accessToken}`;
            const retryRes = await fetch(url, { ...options, headers });
            return await retryRes.json();
          }
        }
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `API error (${response.status})`);
      }

      return await response.json();
    } catch (err: any) {
      console.warn(`[API Client] Request to ${endpoint} failed: ${err.message}`);
      throw err;
    }
  }

  static get<T = any>(endpoint: string, params?: Record<string, any>): Promise<T> {
    let url = endpoint;
    if (params) {
      const query = new URLSearchParams(
        Object.entries(params).filter(([_, v]) => v !== undefined && v !== null)
      ).toString();
      if (query) url += `?${query}`;
    }
    return this.request<T>(url, { method: 'GET' });
  }

  static post<T = any>(endpoint: string, body?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  static put<T = any>(endpoint: string, body?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  static delete<T = any>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

export { ApiClient };

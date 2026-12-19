const BASE_URL = '/api';

export const api = {
  getToken(): string | null {
    return localStorage.getItem('estimate_ai_token');
  },

  setToken(token: string): void {
    localStorage.setItem('estimate_ai_token', token);
  },

  clearToken(): void {
    localStorage.removeItem('estimate_ai_token');
  },

  async request<T>(
    endpoint: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
    body?: any
  ): Promise<T> {
    const token = api.getToken();
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
      method,
      headers,
    };

    if (body) {
      config.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, config);
      
      if (response.status === 401) {
        // Token might have expired
        api.clearToken();
        // Redirect to login if appropriate
        if (!window.location.pathname.startsWith('/login') && !window.location.pathname.startsWith('/register') && window.location.pathname !== '/') {
          window.location.href = '/login?expired=true';
        }
      }

      const responseData = await response.json();
      
      if (!response.ok) {
        throw new Error(responseData.error || responseData.message || 'Request failed');
      }

      return responseData;
    } catch (error: any) {
      console.error(`API Error on ${method} ${endpoint}:`, error);
      throw error;
    }
  },

  get<T>(endpoint: string): Promise<T> {
    return api.request<T>(endpoint, 'GET');
  },

  post<T>(endpoint: string, body?: any): Promise<T> {
    return api.request<T>(endpoint, 'POST', body);
  },

  put<T>(endpoint: string, body?: any): Promise<T> {
    return api.request<T>(endpoint, 'PUT', body);
  },

  delete<T>(endpoint: string): Promise<T> {
    return api.request<T>(endpoint, 'DELETE');
  },
};

export default api;

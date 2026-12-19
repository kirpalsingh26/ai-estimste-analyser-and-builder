import { api } from '@/utils/api'
import { useAuthStore, User } from '@/store/authStore'

export const authService = {
  async login(email: string, password?: string): Promise<{ success: boolean; error?: string }> {
    try {
      const res = await api.post<{ success: boolean; token: string; user: User; error?: string }>('/auth/login', {
        email,
        password,
      });

      if (res.success && res.token) {
        useAuthStore.getState().login(res.user, res.token);
        return { success: true };
      }
      return { success: false, error: res.error || 'Login failed.' };
    } catch (err: any) {
      return { success: false, error: err.message || 'An unexpected network error occurred.' };
    }
  },

  async register(email: string, name: string, password?: string): Promise<{ success: boolean; error?: string }> {
    try {
      const res = await api.post<{ success: boolean; token: string; user: User; error?: string }>('/auth/register', {
        name,
        email,
        password,
      });

      if (res.success && res.token) {
        useAuthStore.getState().login(res.user, res.token);
        return { success: true };
      }
      return { success: false, error: res.error || 'Registration failed.' };
    } catch (err: any) {
      return { success: false, error: err.message || 'An unexpected network error occurred.' };
    }
  },

  async logout(): Promise<void> {
    useAuthStore.getState().logout();
  },

  async requestPasswordReset(email: string): Promise<{ success: boolean; error?: string }> {
    // Mock for now or connect to backend if required
    try {
      await api.post('/auth/forgot-password', { email });
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Failed to request reset.' };
    }
  },

  async resetPassword(token: string, newPassword?: string): Promise<{ success: boolean; error?: string }> {
    try {
      await api.post('/auth/reset-password', { token, password: newPassword });
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Failed to reset password.' };
    }
  }
}

export default authService;

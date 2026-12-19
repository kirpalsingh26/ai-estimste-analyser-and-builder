import { useAuthStore } from '@/store/authStore'

const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))

export const userService = {
  async updateProfile(data: { name?: string; company?: string; email?: string }): Promise<{ success: boolean }> {
    await delay(500)
    useAuthStore.getState().updateProfile(data)
    return { success: true }
  },

  async changePassword(current: string, newPass: string): Promise<{ success: boolean; error?: string }> {
    await delay(800)
    if (!current || !newPass) {
      return { success: false, error: 'Both current and new passwords are required.' }
    }
    return { success: true }
  }
}

export default userService;

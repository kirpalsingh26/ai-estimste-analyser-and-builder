import { create } from 'zustand'
import { api } from '@/utils/api'

export interface User {
  id?: string
  name: string
  email: string
  avatar?: string
  plan: 'free' | 'starter' | 'pro' | 'business'
  credits: number
  company?: string
}

interface AuthState {
  user: User | null
  isLoggedIn: boolean
  isLoading: boolean
  initializeAuth: () => Promise<void>
  login: (user: User, token: string) => void
  logout: () => void
  deductCredits: (amount: number) => Promise<boolean>
  addCredits: (amount: number) => Promise<void>
  updateProfile: (updated: Partial<User>) => Promise<void>
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoggedIn: !!localStorage.getItem('estimate_ai_token'),
  isLoading: true,

  initializeAuth: async () => {
    const token = api.getToken()
    if (!token) {
      set({ isLoggedIn: false, user: null, isLoading: false })
      return
    }

    try {
      const res = await api.get<{ success: boolean; user: User }>('/auth/me')
      if (res.success && res.user) {
        set({ user: res.user, isLoggedIn: true, isLoading: false })
      } else {
        api.clearToken()
        set({ user: null, isLoggedIn: false, isLoading: false })
      }
    } catch (err) {
      console.error('Failed to initialize auth:', err)
      // On network failure, we don't clear token immediately to allow offline or retry
      set({ isLoading: false })
    }
  },

  login: (user, token) => {
    api.setToken(token)
    set({
      isLoggedIn: true,
      user,
    })
  },

  logout: () => {
    api.clearToken()
    set({ isLoggedIn: false, user: null })
  },

  deductCredits: async (amount) => {
    const { user } = get()
    if (!user || user.credits < amount) {
      return false
    }

    const updatedCredits = user.credits - amount
    try {
      const res = await api.put<{ success: boolean; user: User }>('/auth/profile', {
        credits: updatedCredits,
      })
      if (res.success && res.user) {
        set({ user: res.user })
        return true
      }
      return false
    } catch (err) {
      console.error('Failed to deduct credits:', err)
      return false
    }
  },

  addCredits: async (amount) => {
    const { user } = get()
    if (!user) return

    const updatedCredits = user.credits + amount
    try {
      const res = await api.put<{ success: boolean; user: User }>('/auth/profile', {
        credits: updatedCredits,
      })
      if (res.success && res.user) {
        set({ user: res.user })
      }
    } catch (err) {
      console.error('Failed to add credits:', err)
    }
  },

  updateProfile: async (updated) => {
    const { user } = get()
    if (!user) return

    try {
      const res = await api.put<{ success: boolean; user: User }>('/auth/profile', updated)
      if (res.success && res.user) {
        set({ user: res.user })
      }
    } catch (err) {
      console.error('Failed to update profile:', err)
      throw err
    }
  },
}))

export default useAuthStore;

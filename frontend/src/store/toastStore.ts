import { create } from 'zustand'

export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'ai'

export interface ToastMessage {
  id: string
  title?: string
  message: string
  type: ToastType
  duration?: number
}

interface ToastState {
  toasts: ToastMessage[]
  addToast: (toast: Omit<ToastMessage, 'id'>) => void
  removeToast: (id: string) => void
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  addToast: (toast) => {
    const id = Math.random().toString(36).substring(2, 9)
    const newToast = { ...toast, id }
    set((state) => ({ toasts: [...state.toasts, newToast] }))
    
    const delay = toast.duration !== undefined ? toast.duration : 4000
    if (delay > 0) {
      setTimeout(() => {
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }))
      }, delay)
    }
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}))

export const toast = {
  success: (message: string, title?: string) => useToastStore.getState().addToast({ message, title, type: 'success' }),
  error: (message: string, title?: string) => useToastStore.getState().addToast({ message, title, type: 'error' }),
  warning: (message: string, title?: string) => useToastStore.getState().addToast({ message, title, type: 'warning' }),
  info: (message: string, title?: string) => useToastStore.getState().addToast({ message, title, type: 'info' }),
  ai: (message: string, title?: string) => useToastStore.getState().addToast({ message, title, type: 'ai' }),
}

export default useToastStore;

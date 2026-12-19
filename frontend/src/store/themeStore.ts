import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ThemeState {
  theme: 'light' | 'dark'
  toggleTheme: () => void
  setTheme: (theme: 'light' | 'dark') => void
}

const getInitialTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'light'
  
  // Try retrieving saved theme preference
  const saved = localStorage.getItem('theme-storage')
  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      if (parsed?.state?.theme === 'light' || parsed?.state?.theme === 'dark') {
        return parsed.state.theme
      }
    } catch {
      // Fall through to system preference
    }
  }
  
  // Detect system preference
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return systemPrefersDark ? 'dark' : 'light'
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: getInitialTheme(),
      setTheme: (theme) => {
        const root = window.document.documentElement
        root.classList.remove('light', 'dark')
        root.classList.add(theme)
        set({ theme })
      },
      toggleTheme: () => {
        set((state) => {
          const nextTheme = state.theme === 'dark' ? 'light' : 'dark'
          const root = window.document.documentElement
          root.classList.remove('light', 'dark')
          root.classList.add(nextTheme)
          return { theme: nextTheme }
        })
      },
    }),
    {
      name: 'theme-storage',
      // Trigger initial hydration class setup
      onRehydrateStorage: () => (state) => {
        if (state) {
          const root = window.document.documentElement
          root.classList.remove('light', 'dark')
          root.classList.add(state.theme)
        }
      }
    }
  )
)
export default useThemeStore;

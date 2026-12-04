import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Theme = 'light' | 'dark'

interface ThemeState {
  theme: Theme
  toggleTheme: () => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () =>
        set(({ theme }) => ({ theme: theme === 'light' ? 'dark' : 'light' })),
    }),
    {
      name: 'theme',
      partialize: ({ theme }) => ({ theme }),
    },
  ),
)

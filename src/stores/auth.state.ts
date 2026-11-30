import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthUser } from '../types'

interface AuthState {
  user: AuthUser | null
  login: (user: AuthUser) => void
  logout: () => void
}

export const useAuthState = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: ({ id, email }) => set({ user: { id, email } }),
      logout: () => set({ user: null }),
    }),
    {
      name: 'auth',
      partialize: ({ user }) => ({ user }),
    },
  ),
)

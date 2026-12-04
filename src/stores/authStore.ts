import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthTokens } from '@/lib/api/AuthApi'
import type { Membership } from '@/types/membership'

export interface User extends Membership {
  id: string
  email: string
  username: string
  display_name: string
  credibility_score: number
  prediction_points: number
  profile?: {
    bio?: string
    avatar_url?: string
    cover_url?: string
  }
}

interface AuthState {
  user: User | null
  token: string | null // access token
  tokenExpiresAt: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (user: User, tokens: AuthTokens) => void
  setTokens: (tokens: AuthTokens) => void
  logout: () => void
  setLoading: (loading: boolean) => void
  updateUser: (user: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      tokenExpiresAt: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
      login: (user, tokens) => set({
        user,
        token: tokens.access_token,
        tokenExpiresAt: tokens.access_token_expires_at,
        refreshToken: tokens.refresh_token,
        isAuthenticated: true,
        isLoading: false,
      }),
      setTokens: (tokens) => set({
        token: tokens.access_token,
        tokenExpiresAt: tokens.access_token_expires_at,
        refreshToken: tokens.refresh_token,
      }),
      logout: () => set({
        user: null,
        token: null,
        tokenExpiresAt: null,
        refreshToken: null,
        isAuthenticated: false,
        isLoading: false,
      }),
      setLoading: (loading) => set({ isLoading: loading }),
      updateUser: (userData) => {
        const currentUser = get().user
        if (currentUser) {
          set({ user: { ...currentUser, ...userData } })
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token,
        tokenExpiresAt: state.tokenExpiresAt,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
) 
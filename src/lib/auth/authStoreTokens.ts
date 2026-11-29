import { useAuthStore } from '@/stores/authStore'
import type { TokenStore } from './TokenStore'

/** TokenStore backed by the persisted Zustand auth store */
export const authStoreTokens: TokenStore = {
  accessToken: () => useAuthStore.getState().token,
  accessTokenExpiresAt: () => useAuthStore.getState().tokenExpiresAt,
  refreshToken: () => useAuthStore.getState().refreshToken,
  saveTokens: (tokens) => useAuthStore.getState().setTokens(tokens),
  clear: () => useAuthStore.getState().logout(),
}

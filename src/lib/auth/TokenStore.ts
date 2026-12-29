import type { AuthTokens } from '@/lib/api/AuthApi'

/** Where tokens live; the Zustand auth store in the app, a fake in tests */
export interface TokenStore {
  accessToken(): string | null
  accessTokenExpiresAt(): string | null
  refreshToken(): string | null
  saveTokens(tokens: AuthTokens): void
  clear(): void
}

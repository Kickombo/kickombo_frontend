import { TokenRefresher, authStoreTokens } from '@/lib/auth'
import { ApiClient, TokenSource } from './ApiClient'
import { AccountApi } from './AccountApi'
import { AuthApi } from './AuthApi'
import { MediaApi } from './MediaApi'
import { ReportApi } from './ReportApi'

export { ApiClient } from './ApiClient'
export type { ApiSuccess, TokenSource } from './ApiClient'
export { ApiError } from './ApiError'
export type { AuthSession, AuthTokens, RegisterInput } from './AuthApi'
export type { ReportReason, ReportTarget } from './ReportApi'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5500'

// Auth calls use the stored token as is: refreshing from inside a refresh would loop
const authClient = new ApiClient(API_URL, {
  token: async () => authStoreTokens.accessToken(),
  renew: async () => false,
})
export const authApi = new AuthApi(authClient)

// One token source for REST, GraphQL and the WebSocket: the auth store, kept fresh by one refresher
export const tokenRefresher = new TokenRefresher(authStoreTokens, (refreshToken) => authApi.refresh(refreshToken))
const tokens: TokenSource = {
  token: () => tokenRefresher.freshAccessToken(),
  renew: () => tokenRefresher.refresh(),
}
export const apiClient = new ApiClient(API_URL, tokens)
export const accountApi = new AccountApi(apiClient)
export const mediaApi = new MediaApi(apiClient)
export const reportApi = new ReportApi(apiClient)

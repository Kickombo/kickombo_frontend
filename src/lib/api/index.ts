import { useAuthStore } from '@/stores/authStore'
import { ApiClient } from './ApiClient'
import { AuthApi } from './AuthApi'

export { ApiClient } from './ApiClient'
export type { ApiSuccess } from './ApiClient'
export { ApiError } from './ApiError'
export type { AuthSession, RegisterInput } from './AuthApi'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5500'

// One token source for REST and GraphQL: the auth store
export const apiClient = new ApiClient(API_URL, () => useAuthStore.getState().token)
export const authApi = new AuthApi(apiClient)

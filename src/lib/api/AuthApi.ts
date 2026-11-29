import type { User } from '@/stores/authStore'
import { ApiClient } from './ApiClient'

export interface AuthTokens {
  access_token: string
  access_token_expires_at: string
  refresh_token: string
  refresh_token_expires_at: string
}

export interface AuthSession extends AuthTokens {
  user: User
}

export interface RegisterInput {
  email: string
  username: string
  password: string
  display_name?: string
}

/** The backend's /api/auth endpoints (accounts module) */
export class AuthApi {
  constructor(private client: ApiClient) {}

  async login(email: string, password: string): Promise<AuthSession> {
    return (await this.client.post<AuthSession>('/api/auth/login', { email, password })).data
  }

  async register(input: RegisterInput): Promise<AuthSession> {
    return (await this.client.post<AuthSession>('/api/auth/register', input)).data
  }

  async refresh(refreshToken: string): Promise<AuthTokens> {
    return (await this.client.post<AuthTokens>('/api/auth/refresh', { refresh_token: refreshToken })).data
  }

  /** Emails a reset code; the reply is the same whether or not the email has an account */
  async forgotPassword(email: string): Promise<void> {
    await this.client.post<null>('/api/auth/password/forgot', { email })
  }

  /** Sets the new password; every device is signed out */
  async resetPassword(email: string, code: string, password: string): Promise<void> {
    await this.client.post<null>('/api/auth/password/reset', { email, code, password })
  }

  /** Signs this device out on the server */
  async logout(): Promise<void> {
    await this.client.post<null>('/api/auth/logout', {})
  }
}

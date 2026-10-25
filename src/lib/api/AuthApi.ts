import type { User } from '@/stores/authStore'
import { ApiClient } from './ApiClient'

export interface AuthSession {
  user: User
  token: string
}

export interface RegisterInput {
  email: string
  username: string
  password: string
  display_name?: string
}

export class AuthApi {
  constructor(private client: ApiClient) {}

  async login(email: string, password: string): Promise<AuthSession> {
    return (await this.client.post<AuthSession>('/api/users/login', { email, password })).data
  }

  async register(input: RegisterInput): Promise<AuthSession> {
    return (await this.client.post<AuthSession>('/api/users/register', input)).data
  }
}

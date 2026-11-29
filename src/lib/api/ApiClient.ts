import { AppError } from '@/lib/errors/AppError'
import { ApiError } from './ApiError'

/** Supplies the access token, and renews it when the server says it is dead */
export interface TokenSource {
  token(): Promise<string | null>
  /** True when new tokens were obtained and the request is worth retrying */
  renew(): Promise<boolean>
}

// Codes that mean "your access token is no good"; a refresh may fix them
const RENEWABLE = new Set(['AUTH_TOKEN_INVALID', 'AUTH_TOKEN_EXPIRED'])

export interface ApiSuccess<T> {
  success: true
  code: string
  message: string
  data: T
}

interface ApiFailure {
  success: false
  code: string
  message: string
  details?: unknown
}

/**
 * REST calls to the backend (auth, media upload, reports). Sends the access
 * token and the UI locale, and turns error responses into ApiError.
 * Everything else is GraphQL: see src/lib/graphql.
 */
export class ApiClient {
  constructor(
    private baseURL: string,
    private tokens: TokenSource
  ) {}

  get<T>(endpoint: string) {
    return this.request<T>('GET', endpoint)
  }

  post<T>(endpoint: string, body: unknown) {
    return this.request<T>('POST', endpoint, body)
  }

  put<T>(endpoint: string, body: unknown) {
    return this.request<T>('PUT', endpoint, body)
  }

  delete<T>(endpoint: string) {
    return this.request<T>('DELETE', endpoint)
  }

  private async request<T>(method: string, endpoint: string, body?: unknown, retried = false): Promise<ApiSuccess<T>> {
    const token = await this.tokens.token()
    let response: Response
    try {
      response = await fetch(`${this.baseURL}${endpoint}`, {
        method,
        headers: this.headers(token),
        body: body === undefined ? undefined : JSON.stringify(body),
      })
    } catch {
      throw new AppError('NETWORK')
    }

    const payload = (await response.json().catch(() => null)) as ApiSuccess<T> | ApiFailure | null
    if (!payload) throw new ApiError('INTERNAL_ERROR', response.status, '')
    if (!payload.success) {
      if (token && !retried && RENEWABLE.has(payload.code) && (await this.tokens.renew())) {
        return this.request<T>(method, endpoint, body, true)
      }
      throw new ApiError(payload.code, response.status, payload.message, payload.details)
    }
    return payload
  }

  private headers(token: string | null): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      'Accept-Language': typeof document === 'undefined' ? '' : document.documentElement.lang,
      ...(token && { Authorization: `Bearer ${token}` }),
    }
  }
}

import type { AuthTokens } from '@/lib/api/AuthApi'
import type { TokenStore } from './TokenStore'

export type RefreshCall = (refreshToken: string) => Promise<AuthTokens>

// Refresh this long before the access token runs out, so requests never carry a dead one
const EARLY_MS = 60_000

/**
 * Keeps the access token fresh for REST, GraphQL and the WebSocket.
 * Only one refresh runs at a time: the backend treats a reused refresh token
 * as stolen and signs the device out, so concurrent refreshes must share one call.
 */
export class TokenRefresher {
  private inFlight: Promise<boolean> | null = null

  constructor(
    private store: TokenStore,
    private callRefresh: RefreshCall,
    private now: () => number = Date.now
  ) {}

  /** The access token to send, refreshing first if it is about to expire */
  async freshAccessToken(): Promise<string | null> {
    const expiresAt = this.store.accessTokenExpiresAt()
    if (this.store.accessToken() && expiresAt && Date.parse(expiresAt) - this.now() < EARLY_MS) {
      await this.refresh()
    }
    return this.store.accessToken()
  }

  /** Trades the refresh token for new tokens; false (and signed out) when that fails */
  refresh(): Promise<boolean> {
    this.inFlight ??= this.run().finally(() => {
      this.inFlight = null
    })
    return this.inFlight
  }

  private async run(): Promise<boolean> {
    const refreshToken = this.store.refreshToken()
    if (!refreshToken) return false
    try {
      this.store.saveTokens(await this.callRefresh(refreshToken))
      return true
    } catch {
      this.store.clear()
      return false
    }
  }
}

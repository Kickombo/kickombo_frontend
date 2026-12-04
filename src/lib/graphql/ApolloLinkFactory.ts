import { ApolloLink, HttpLink } from '@apollo/client'
import { SetContextLink } from '@apollo/client/link/context'
import { GraphQLWsLink } from '@apollo/client/link/subscriptions'
import { OperationTypeNode } from 'graphql'
import { createClient } from 'graphql-ws'
import { GRAPHQL_HTTP_URL, GRAPHQL_WS_URL } from './endpoints'

/** Access tokens for Apollo: the current one (fresh), and a forced renewal after a rejection */
export interface ApolloTokens {
  token(): Promise<string | null>
  renew(): Promise<boolean>
  /** False once there is no refresh token left (signed out) */
  canRenew(): boolean
}

// The backend closes the socket with this code when the token is missing, bad or signed out
const FORBIDDEN = 4403

const closeCode = (event: unknown): number | undefined =>
  typeof event === 'object' && event !== null && 'code' in event ? Number((event as { code: unknown }).code) : undefined

/**
 * Builds the Apollo link chain: queries and mutations over HTTP,
 * subscriptions over WebSocket (graphql-ws), both authenticated with
 * the current access token and sent in the UI's locale.
 */
export class ApolloLinkFactory {
  // Set by a 4403 close: the next connection attempt refreshes before it sends a token
  private renewBeforeConnect = false

  constructor(private tokens: ApolloTokens) {}

  create(): ApolloLink {
    const http = this.authLink().concat(new HttpLink({ uri: GRAPHQL_HTTP_URL }))

    // WebSockets only exist in the browser; during SSR everything goes over HTTP
    if (typeof window === 'undefined') return http

    return ApolloLink.split(
      (operation) => operation.operationType === OperationTypeNode.SUBSCRIPTION,
      this.wsLink(),
      http
    )
  }

  private authLink(): ApolloLink {
    return new SetContextLink(async (prevContext) => {
      const token = await this.tokens.token()
      return {
        headers: {
          ...prevContext.headers,
          // Error messages come back in the UI's language (browsers add it to WebSocket upgrades themselves)
          ...(typeof document !== 'undefined' && { 'accept-language': document.documentElement.lang }),
          ...(token && { authorization: `Bearer ${token}` }),
        },
      }
    })
  }

  private wsLink(): ApolloLink {
    return new GraphQLWsLink(
      createClient({
        url: GRAPHQL_WS_URL,
        // A function, so every reconnect sends the current token
        connectionParams: async () => {
          if (this.renewBeforeConnect) {
            this.renewBeforeConnect = false
            await this.tokens.renew()
          }
          const token = await this.tokens.token()
          return token ? { authorization: `Bearer ${token}` } : {}
        },
        // Rejected token: refresh and reconnect, unless the user is signed out
        shouldRetry: (event) => closeCode(event) !== FORBIDDEN || this.tokens.canRenew(),
        on: {
          closed: (event) => {
            if (closeCode(event) === FORBIDDEN) this.renewBeforeConnect = true
          },
        },
      })
    )
  }
}

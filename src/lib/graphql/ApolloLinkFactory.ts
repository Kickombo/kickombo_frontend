import { ApolloLink, HttpLink } from '@apollo/client'
import { SetContextLink } from '@apollo/client/link/context'
import { GraphQLWsLink } from '@apollo/client/link/subscriptions'
import { OperationTypeNode } from 'graphql'
import { createClient } from 'graphql-ws'
import { GRAPHQL_HTTP_URL, GRAPHQL_WS_URL } from './endpoints'

// Resolves to the access token to send, refreshing it first when it is about to expire
export type TokenProvider = () => Promise<string | null>

/**
 * Builds the Apollo link chain: queries and mutations over HTTP,
 * subscriptions over WebSocket (graphql-ws), both authenticated with
 * the current access token and sent in the UI's locale.
 */
export class ApolloLinkFactory {
  constructor(private getToken: TokenProvider) {}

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
      const token = await this.getToken()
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
          const token = await this.getToken()
          return token ? { authorization: `Bearer ${token}` } : {}
        },
      })
    )
  }
}

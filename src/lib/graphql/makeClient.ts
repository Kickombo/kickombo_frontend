import { ApolloClient, InMemoryCache } from '@apollo/client-integration-nextjs'
import { tokenRefresher } from '@/lib/api'
import { authStoreTokens } from '@/lib/auth'
import { ApolloLinkFactory } from './ApolloLinkFactory'
import { typePolicies } from './cachePolicies'

// Called by ApolloNextAppProvider: once in the browser, once per SSR request
export function makeClient() {
  const links = new ApolloLinkFactory({
    token: () => tokenRefresher.freshAccessToken(),
    renew: () => tokenRefresher.refresh(),
    canRenew: () => authStoreTokens.refreshToken() !== null,
  })

  return new ApolloClient({
    cache: new InMemoryCache({ typePolicies }),
    link: links.create(),
  })
}

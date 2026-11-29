import { ApolloClient, InMemoryCache } from '@apollo/client-integration-nextjs'
import { tokenRefresher } from '@/lib/api'
import { ApolloLinkFactory } from './ApolloLinkFactory'

// Called by ApolloNextAppProvider: once in the browser, once per SSR request
export function makeClient() {
  const links = new ApolloLinkFactory(() => tokenRefresher.freshAccessToken())

  return new ApolloClient({
    cache: new InMemoryCache(),
    link: links.create(),
  })
}

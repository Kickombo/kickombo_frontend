import { ApolloClient, InMemoryCache } from '@apollo/client-integration-nextjs'
import { useAuthStore } from '@/stores/authStore'
import { ApolloLinkFactory } from './ApolloLinkFactory'

// Called by ApolloNextAppProvider: once in the browser, once per SSR request
export function makeClient() {
  const links = new ApolloLinkFactory(() => useAuthStore.getState().token)

  return new ApolloClient({
    cache: new InMemoryCache(),
    link: links.create(),
  })
}

'use client'

import { ApolloNextAppProvider } from '@apollo/client-integration-nextjs'
import { ServiceWorkerRegistrar } from '@/components/pwa/ServiceWorkerRegistrar'
import { makeClient } from '@/lib/graphql/makeClient'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ApolloNextAppProvider makeClient={makeClient}>
      <ServiceWorkerRegistrar />
      {children}
    </ApolloNextAppProvider>
  )
}

'use client'

import { ApolloNextAppProvider } from '@apollo/client-integration-nextjs'
import { IosInstallSteps } from '@/components/pwa/IosInstallSteps'
import { ServiceWorkerRegistrar } from '@/components/pwa/ServiceWorkerRegistrar'
import { UpdateNotice } from '@/components/pwa/UpdateNotice'
import { makeClient } from '@/lib/graphql/makeClient'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ApolloNextAppProvider makeClient={makeClient}>
      <ServiceWorkerRegistrar />
      {children}
      <UpdateNotice />
      <IosInstallSteps />
    </ApolloNextAppProvider>
  )
}

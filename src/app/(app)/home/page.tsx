'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { AppShell } from '@/components/shell/AppShell'
import { FeedTab, FeedTabs } from '@/components/shell/FeedTabs'
import { useRequireAuth } from '@/hooks/useRequireAuth'

// The signed-in home (concept board: Web / Mobile home feed). The feed itself arrives in group 6B.
export default function HomePage() {
  const t = useTranslations('feed')
  const user = useRequireAuth()
  const [tab, setTab] = useState<FeedTab>('FOR_YOU')
  if (!user) return null

  return (
    <AppShell>
      <FeedTabs value={tab} onChange={setTab} />
      <p className="px-4 py-10 text-center text-muted">{t('comingNext')}</p>
    </AppShell>
  )
}

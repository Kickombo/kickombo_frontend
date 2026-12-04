'use client'

import { useState } from 'react'
import { Composer } from '@/components/composer/Composer'
import { FeedList } from '@/components/feed/FeedList'
import { AppShell } from '@/components/shell/AppShell'
import { FeedTab, FeedTabs } from '@/components/shell/FeedTabs'
import { useRequireAuth } from '@/hooks/useRequireAuth'

// The signed-in home (concept boards: Web home feed, Mobile home feed)
export default function HomePage() {
  const user = useRequireAuth()
  const [tab, setTab] = useState<FeedTab>('FOR_YOU')
  if (!user) return null

  return (
    <AppShell>
      <FeedTabs value={tab} onChange={setTab} />
      <div className="hidden md:block">
        <Composer />
      </div>
      <FeedList key={tab} kind={tab} />
    </AppShell>
  )
}

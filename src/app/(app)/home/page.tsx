'use client'

import { useState } from 'react'
import { Composer } from '@/components/composer/Composer'
import { FeedList } from '@/components/feed/FeedList'
import { LiveNowCard } from '@/components/match/LiveNowCard'
import { LiveStrip } from '@/components/match/LiveStrip'
import { PredictClimbCard } from '@/components/prediction/PredictClimbCard'
import { AppShell } from '@/components/shell/AppShell'
import { FeedTab, FeedTabs } from '@/components/shell/FeedTabs'
import { useRequireAuth } from '@/hooks/useRequireAuth'

// The signed-in home (concept boards: Web home feed, Mobile home feed)
export default function HomePage() {
  const user = useRequireAuth()
  const [tab, setTab] = useState<FeedTab>('FOR_YOU')
  if (!user) return null

  return (
    <AppShell rail={<><LiveNowCard /><PredictClimbCard /></>}>
      <FeedTabs value={tab} onChange={setTab} />
      <LiveStrip />
      <div className="hidden md:block">
        <Composer />
      </div>
      <FeedList key={tab} kind={tab} />
    </AppShell>
  )
}

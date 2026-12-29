'use client'

import { use } from 'react'
import { useTranslations } from 'next-intl'
import { LiveThread } from '@/components/match/LiveThread'
import { MatchTabs } from '@/components/match/MatchTabs'
import { PredictionSplit } from '@/components/match/PredictionSplit'
import { Scoreboard } from '@/components/match/Scoreboard'
import { ThreadComposer } from '@/components/match/ThreadComposer'
import { AppShell } from '@/components/shell/AppShell'
import { PageHeader } from '@/components/shell/PageHeader'
import { Spinner } from '@/components/ui/Spinner'
import { useMatch } from '@/hooks/useMatch'
import { useRequireAuth } from '@/hooks/useRequireAuth'

// The Match Hub (concept board: Mobile live Match Hub): scoreboard, fans' split, live thread
export default function MatchHubPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const t = useTranslations('match')
  const user = useRequireAuth()
  const { match, loading } = useMatch(id)
  if (!user) return null

  const context = match ? [match.competition.name, match.round].filter(Boolean).join(' · ') : ''
  return (
    <AppShell>
      <PageHeader title={t('title')} subtitle={context} />
      {!match && loading && (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      )}
      {!match && !loading && <p className="px-4 py-10 text-center text-muted">{t('notFound')}</p>}
      {match && (
        <>
          <Scoreboard match={match} />
          <MatchTabs />
          <PredictionSplit match={match} />
          <LiveThread matchId={match.id} />
          <ThreadComposer matchId={match.id} />
        </>
      )}
    </AppShell>
  )
}

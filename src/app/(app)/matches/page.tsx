'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { LoadMore } from '@/components/feed/LoadMore'
import { MatchCard } from '@/components/match/MatchCard'
import { AppShell } from '@/components/shell/AppShell'
import { PageHeader } from '@/components/shell/PageHeader'
import { useMatches } from '@/hooks/useMatches'
import { useRequireAuth } from '@/hooks/useRequireAuth'
import type { MatchStatus } from '@/types/match'

type ListStatus = Extract<MatchStatus, 'LIVE' | 'UPCOMING' | 'COMPLETED'>
const TABS: ListStatus[] = ['LIVE', 'UPCOMING', 'COMPLETED']

function MatchList({ status }: { status: ListStatus }) {
  const t = useTranslations('match.list')
  const list = useMatches(status)
  if (!list.loading && !list.matches.length) return <p className="px-8 py-10 text-center text-muted">{t(`empty.${status}`)}</p>
  return (
    <div className="flex flex-col gap-2 p-4">
      {list.matches.map((match) => (
        <MatchCard key={match.id} match={match} />
      ))}
      <LoadMore hasMore={list.hasMore} loading={list.loading} onLoad={() => void list.loadMore()} />
    </div>
  )
}

// Match Hub entry: live, upcoming and finished matches; each opens its own hub
export default function MatchesPage() {
  const t = useTranslations('match.list')
  const user = useRequireAuth()
  const [tab, setTab] = useState<ListStatus>('LIVE')
  if (!user) return null

  return (
    <AppShell>
      <PageHeader title={t('title')} />
      <div role="tablist" className="flex border-b border-line">
        {TABS.map((status) => (
          <button key={status} type="button" role="tab" aria-selected={status === tab} onClick={() => setTab(status)}
            className={`flex h-[50px] flex-1 flex-col items-center justify-end ${status === tab ? 'font-bold text-fg' : 'text-muted'}`}>
            <span className="flex items-center gap-2 pb-3">
              {status === 'LIVE' && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-live" />}
              {t(status)}
            </span>
            <span className={`h-1 w-12 rounded-sm ${status === tab ? 'bg-accent' : 'bg-transparent'}`} />
          </button>
        ))}
      </div>
      <MatchList key={tab} status={tab} />
    </AppShell>
  )
}

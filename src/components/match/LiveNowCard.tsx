'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useMatches } from '@/hooks/useMatches'
import { MatchCard } from './MatchCard'

// The web right rail's "Live now" card (concept: Web home feed); hidden when nothing is live
export function LiveNowCard() {
  const t = useTranslations('match')
  const { matches } = useMatches('LIVE', 3)
  if (!matches.length) return null

  return (
    <section className="rounded-2xl border border-line px-4 py-3.5">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-xl font-extrabold">{t('liveNow')}</h2>
        <span className="rounded bg-live-strong px-1.5 py-0.5 text-xs font-extrabold text-white">{t('liveCount', { count: matches.length })}</span>
      </div>
      <div className="flex flex-col gap-2">
        {matches.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
      <Link href="/matches" className="block pt-3">
        {t('openHub')}
      </Link>
    </section>
  )
}

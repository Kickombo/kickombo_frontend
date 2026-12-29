'use client'

import Link from 'next/link'
import { useQuery } from '@apollo/client/react'
import { useTranslations } from 'next-intl'
import { MY_STANDING } from '@/graphql/predictions/documents'

// The web right rail's "Predict & climb" card, with your credibility ring (board: Web home feed)
export function PredictClimbCard() {
  const t = useTranslations('prediction.climb')
  const { data } = useQuery(MY_STANDING, { variables: { period: 'WEEK' } })
  const credibility = Math.round(data?.me?.credibility_score ?? 40)
  const rank = data?.myRank

  return (
    <section className="rounded-2xl border border-line p-4">
      <h2 className="mb-1.5 text-xl font-extrabold">{t('title')}</h2>
      <p className="mb-3.5 text-fg-soft">{t('body')}</p>
      <div className="mb-3.5 flex items-center gap-3.5">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-accent font-display text-[22px] font-extrabold">
          {credibility}
        </div>
        <div>
          <div className="font-bold">{t('yourCredibility')}</div>
          <div className="text-[13px] text-muted">
            {rank ? t('standing', { rank: rank.rank, correct: rank.correct, settled: rank.settled }) : t('unranked')}
          </div>
        </div>
      </div>
      <Link href="/leaderboard" className="btn-primary inline-block px-[18px] py-2.5 text-black hover:text-black">
        {t('seeLeaderboard')}
      </Link>
    </section>
  )
}

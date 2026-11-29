'use client'

import { useQuery } from '@apollo/client/react'
import { useTranslations } from 'next-intl'
import { LoadMore } from '@/components/feed/LoadMore'
import { KickCard } from '@/components/kick/KickCard'
import { USER_KICKS, USER_PREDICTIONS } from '@/graphql/profiles/documents'
import type { ProfileTab } from '@/types/profile'
import { PredictionRow } from './PredictionRow'

function KicksTab({ userId, tab }: { userId: string; tab: Exclude<ProfileTab, 'PREDICTIONS'> }) {
  const t = useTranslations('profile.empty')
  const { data, loading, fetchMore } = useQuery(USER_KICKS, { variables: { user_id: userId, tab }, notifyOnNetworkStatusChange: true })
  const page = data?.userKicks
  if (!loading && !page?.items.length) return <p className="px-8 py-10 text-center text-muted">{t(tab)}</p>
  return (
    <div>
      {page?.items.map((item) => (
        <KickCard key={item.id} kick={item.kick} rekickedBy={item.rekicked_by} />
      ))}
      <LoadMore hasMore={Boolean(page?.next_cursor) || (loading && !page)} loading={loading}
        onLoad={() => void (page?.next_cursor && fetchMore({ variables: { user_id: userId, tab, after: page.next_cursor } }))} />
    </div>
  )
}

function PredictionsTab({ userId }: { userId: string }) {
  const t = useTranslations('profile.empty')
  const { data, loading, fetchMore } = useQuery(USER_PREDICTIONS, { variables: { user_id: userId }, notifyOnNetworkStatusChange: true })
  const page = data?.userPredictions
  if (!loading && !page?.items.length) return <p className="px-8 py-10 text-center text-muted">{t('PREDICTIONS')}</p>
  return (
    <div>
      {page?.items.map((p) => (
        <PredictionRow key={p.id} prediction={p} />
      ))}
      <LoadMore hasMore={Boolean(page?.next_cursor) || (loading && !page)} loading={loading}
        onLoad={() => void (page?.next_cursor && fetchMore({ variables: { user_id: userId, after: page.next_cursor } }))} />
    </div>
  )
}

// The content under the profile's Kicks / Analysis / Predictions / Media tabs
export function ProfileTabContent({ userId, tab }: { userId: string; tab: ProfileTab }) {
  return tab === 'PREDICTIONS' ? <PredictionsTab userId={userId} /> : <KicksTab userId={userId} tab={tab} />
}

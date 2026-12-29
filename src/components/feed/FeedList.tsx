'use client'

import { useTranslations } from 'next-intl'
import { KickCard } from '@/components/kick/KickCard'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import { useFeed } from '@/hooks/useFeed'
import type { FeedKind } from '@/types/kick'
import { LoadMore } from './LoadMore'

// A feed's kicks with endless scrolling, an empty state and a retry on errors
export function FeedList({ kind }: { kind: FeedKind }) {
  const t = useTranslations('feed')
  const errorMessage = useErrorMessage()
  const feed = useFeed(kind)

  if (feed.error && !feed.items.length) {
    return (
      <div className="px-4 py-10 text-center">
        <p className="text-muted">{errorMessage(feed.error)}</p>
        <button type="button" onClick={() => void feed.refresh()} className="mt-4 h-9 rounded-full border border-line-strong px-4 font-bold hover:bg-raised">
          {t('retry')}
        </button>
      </div>
    )
  }

  if (!feed.loading && !feed.items.length) {
    return <p className="px-8 py-12 text-center text-muted">{t(`empty.${kind}`)}</p>
  }

  return (
    <div>
      {feed.items.map((item) => (
        <KickCard key={item.id} kick={item.kick} rekickedBy={item.rekicked_by} />
      ))}
      <LoadMore hasMore={feed.hasMore || (feed.loading && !feed.items.length)} loading={feed.loading} onLoad={() => void feed.loadMore()} />
    </div>
  )
}

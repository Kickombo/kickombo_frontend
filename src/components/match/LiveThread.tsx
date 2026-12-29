'use client'

import { useTranslations } from 'next-intl'
import { LoadMore } from '@/components/feed/LoadMore'
import { KickCard } from '@/components/kick/KickCard'
import { useMatchThread } from '@/hooks/useMatchThread'

// Every kick on the match, newest first; new ones arrive on their own
export function LiveThread({ matchId }: { matchId: string }) {
  const t = useTranslations('match.thread')
  const thread = useMatchThread(matchId)

  if (!thread.loading && !thread.items.length) return <p className="px-8 py-10 text-center text-muted">{t('empty')}</p>
  return (
    <div>
      {thread.items.map((item) => (
        <KickCard key={item.id} kick={item.kick} />
      ))}
      <LoadMore hasMore={thread.hasMore || (thread.loading && !thread.items.length)} loading={thread.loading} onLoad={() => void thread.loadMore()} />
    </div>
  )
}

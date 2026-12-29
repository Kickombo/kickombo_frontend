'use client'

import { use } from 'react'
import { useTranslations } from 'next-intl'
import { Composer } from '@/components/composer/Composer'
import { LoadMore } from '@/components/feed/LoadMore'
import { KickCard } from '@/components/kick/KickCard'
import { AppShell } from '@/components/shell/AppShell'
import { PageHeader } from '@/components/shell/PageHeader'
import { Spinner } from '@/components/ui/Spinner'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import { useRequireAuth } from '@/hooks/useRequireAuth'
import { useThread } from '@/hooks/useThread'

// A kick and its conversation: the kicks above it, the kick, a reply box and replies (newest first)
export default function ThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const t = useTranslations('thread')
  const errorMessage = useErrorMessage()
  const user = useRequireAuth()
  const { thread, loading, error, loadMore } = useThread(id)
  if (!user) return null

  return (
    <AppShell>
      <PageHeader title={t('title')} />
      {error && !thread && <p className="px-4 py-10 text-center text-muted">{errorMessage(error)}</p>}
      {!thread && loading && (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      )}
      {thread && (
        <>
          {thread.ancestors.map((kick) => (
            <KickCard key={kick.id} kick={kick} inThread />
          ))}
          <KickCard kick={thread.kick} focused />
          {!thread.kick.deleted && <Composer replyToId={thread.kick.id} />}
          {thread.replies.items.map((kick) => (
            <KickCard key={kick.id} kick={kick} inThread />
          ))}
          <LoadMore hasMore={Boolean(thread.replies.next_cursor)} loading={loading} onLoad={() => void loadMore()} />
        </>
      )}
    </AppShell>
  )
}

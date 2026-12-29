'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { LoadMore } from '@/components/feed/LoadMore'
import { NotificationRow } from '@/components/notifications/NotificationRow'
import { NotificationTabs } from '@/components/notifications/NotificationTabs'
import { AppShell } from '@/components/shell/AppShell'
import { PageHeader } from '@/components/shell/PageHeader'
import { useNotifications } from '@/hooks/useNotifications'
import { useRequireAuth } from '@/hooks/useRequireAuth'
import type { NotificationFilter } from '@/types/notification'

function NotificationList({ filter }: { filter: NotificationFilter }) {
  const t = useTranslations('notifications')
  const { items, fresh, loading, hasMore, loadMore } = useNotifications(filter)
  if (!loading && !items.length) return <p className="px-8 py-10 text-center text-muted">{t(`empty.${filter}`)}</p>
  return (
    <div>
      {items.map((n) => (
        <NotificationRow key={n.id} notification={n} fresh={fresh.has(n.id)} />
      ))}
      <LoadMore hasMore={hasMore || (loading && !items.length)} loading={loading} onLoad={loadMore} />
    </div>
  )
}

export default function NotificationsPage() {
  const t = useTranslations('notifications')
  const user = useRequireAuth()
  const [filter, setFilter] = useState<NotificationFilter>('ALL')
  if (!user) return null
  return (
    <AppShell>
      <PageHeader title={t('title')} />
      <NotificationTabs value={filter} onChange={setFilter} />
      <NotificationList key={filter} filter={filter} />
    </AppShell>
  )
}

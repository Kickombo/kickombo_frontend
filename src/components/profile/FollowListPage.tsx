'use client'

import Link from 'next/link'
import { useQuery } from '@apollo/client/react'
import { useTranslations } from 'next-intl'
import { UserBadges } from '@/components/badges/UserBadges'
import { LoadMore } from '@/components/feed/LoadMore'
import { AppShell } from '@/components/shell/AppShell'
import { PageHeader } from '@/components/shell/PageHeader'
import { Avatar } from '@/components/ui/Avatar'
import { FOLLOW_LIST, FOLLOWING_LIST } from '@/graphql/profiles/documents'
import { useProfile } from '@/hooks/useProfile'
import { useRequireAuth } from '@/hooks/useRequireAuth'
import { FollowButton } from './FollowButton'

// A person's followers or the people they follow, newest first, each with a Follow button
export function FollowListPage({ username, kind }: { username: string; kind: 'followers' | 'following' }) {
  const t = useTranslations('profile')
  const me = useRequireAuth()
  const { profile } = useProfile(username)
  const { data, loading, fetchMore } = useQuery(kind === 'followers' ? FOLLOW_LIST : FOLLOWING_LIST, {
    variables: { user_id: profile?.id ?? '' },
    skip: !profile,
    notifyOnNetworkStatusChange: true,
  })
  if (!me) return null
  const page = data?.[kind]

  return (
    <AppShell>
      <PageHeader title={t(`lists.${kind}`)} subtitle={profile ? t('handle', { username: profile.username }) : undefined} />
      {!loading && profile && !page?.items.length && (
        <p className="px-8 py-10 text-center text-muted">{t(kind === 'followers' ? 'lists.emptyFollowers' : 'lists.emptyFollowing')}</p>
      )}
      {page?.items.map(({ user, followed_by_viewer }) => (
        <Link key={user.id} href={`/u/${user.username}`} className="flex items-center gap-3 border-b border-line px-4 py-3 text-fg hover:bg-[#080808] hover:text-fg">
          <Avatar id={user.id} name={user.display_name} url={user.avatar_url} size={42} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 font-bold">
              <span className="truncate">{user.display_name}</span>
              <UserBadges user={user} />
            </div>
            <div className="text-sm text-muted">{t('handle', { username: user.username })}</div>
          </div>
          {user.id !== me.id && followed_by_viewer !== null && <FollowButton userId={user.id} following={followed_by_viewer} size="sm" />}
        </Link>
      ))}
      <LoadMore hasMore={Boolean(page?.next_cursor)} loading={loading}
        onLoad={() => void (page?.next_cursor && profile && fetchMore({ variables: { user_id: profile.id, after: page.next_cursor } }))} />
    </AppShell>
  )
}

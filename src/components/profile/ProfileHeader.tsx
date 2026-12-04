'use client'

import Link from 'next/link'
import { useFormatter, useTranslations } from 'next-intl'
import { UserBadges } from '@/components/badges/UserBadges'
import { Avatar } from '@/components/ui/Avatar'
import type { Profile } from '@/types/profile'
import { ClubChip } from './ClubChip'
import { FollowButton } from './FollowButton'
import { StatTiles } from './StatTiles'
import { ProfileMenu } from '@/components/safety/ProfileMenu'

// Everything above the tabs on the concept's profile board
export function ProfileHeader({ profile, onEdit }: { profile: Profile; onEdit: () => void }) {
  const t = useTranslations('profile')
  const format = useFormatter()
  const meta = [profile.location, profile.website, t('joined', { date: format.dateTime(new Date(profile.joined_at), { month: 'long', year: 'numeric' }) })]

  return (
    <div className="px-4">
      <div className="-mt-9 flex items-end justify-between sm:-mt-12">
        {/* Positioned so it paints over the banner it overlaps */}
        <span className="relative z-10 rounded-full ring-4 ring-ink">
          <Avatar id={profile.id} name={profile.display_name} url={profile.avatar_url} size={78} />
        </span>
        {profile.is_me ? (
          <button type="button" onClick={onEdit} className="h-9 rounded-full border border-line-strong px-4 font-bold hover:bg-raised">
            {t('editProfile')}
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <ProfileMenu profile={profile} />
            {/* Nothing to follow while you've blocked them; Unblock sits below */}
            {!profile.blocked_by_viewer && profile.followed_by_viewer !== null && (
              <FollowButton userId={profile.id} following={profile.followed_by_viewer} />
            )}
          </div>
        )}
      </div>

      <div className="mt-2.5 flex items-center gap-1 text-xl font-extrabold">
        {profile.display_name}
        <UserBadges user={profile} />
      </div>
      <div className="text-muted">{t('handle', { username: profile.username })}</div>
      {profile.bio && <p className="my-2 whitespace-pre-wrap text-fg-soft">{profile.bio}</p>}
      <div className="mb-2 flex flex-wrap gap-x-3 text-sm text-muted">
        {meta.filter(Boolean).map((item, i) =>
          item === profile.website ? (
            <a key={i} href={item!} target="_blank" rel="noopener noreferrer nofollow">{item!.replace(/^https?:\/\//, '')}</a>
          ) : (
            <span key={i}>{item}</span>
          )
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {profile.favourite_teams.map((team) => (
          <ClubChip key={team.id} team={team} />
        ))}
        {profile.is_me && profile.favourite_teams.length < 3 && (
          <button type="button" onClick={onEdit} className="h-7 rounded-full border border-dashed border-line-strong px-2.5 text-[13px] text-muted hover:text-fg">
            {t('addClub')}
          </button>
        )}
      </div>

      <div className="mt-2.5 flex gap-4 text-sm">
        <Link href={`/u/${profile.username}/following`} className="text-muted hover:text-muted hover:underline">
          {t.rich('followingCount', { count: profile.following_count, b: (chunk) => <b className="text-fg">{chunk}</b> })}
        </Link>
        <Link href={`/u/${profile.username}/followers`} className="text-muted hover:text-muted hover:underline">
          {t.rich('followersCount', { count: profile.followers_count, b: (chunk) => <b className="text-fg">{chunk}</b> })}
        </Link>
      </div>

      <StatTiles stats={profile.prediction_stats} />
    </div>
  )
}

'use client'

import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import { Avatar } from '@/components/ui/Avatar'
import { KickMark } from '@/components/ui/KickMark'
import { useSignOut } from '@/hooks/useSignOut'
import { useMyProfile } from '@/hooks/useProfile'
import { useAuthStore } from '@/stores/authStore'

// Phone header: your avatar (tap to sign out for now), the K mark, feed settings
export function MobileHeader() {
  const t = useTranslations('shell')
  const user = useAuthStore((state) => state.user)
  const myProfile = useMyProfile()
  const signOut = useSignOut()

  return (
    <header className="flex items-center justify-between px-4 pb-1.5 pt-3.5 md:hidden">
      {user ? (
        <button type="button" onClick={signOut} aria-label={t('signOut', { username: user.username })} className="rounded-full">
          <Avatar id={user.id} name={user.display_name || user.username} url={myProfile?.avatar_url ?? user.profile?.avatar_url} size={34} />
        </button>
      ) : (
        <span className="w-[34px]" />
      )}
      <KickMark size={34} />
      <button type="button" disabled aria-label={t('feedSettings')} className="flex h-[34px] w-[34px] items-center justify-center text-muted">
        <Icon name="settings" />
      </button>
    </header>
  )
}

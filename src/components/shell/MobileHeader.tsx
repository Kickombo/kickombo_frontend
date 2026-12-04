'use client'

import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import { Avatar } from '@/components/ui/Avatar'
import { KickMark } from '@/components/ui/KickMark'
import { Menu, MenuButton, MenuItems } from '@headlessui/react'
import { useMyProfile } from '@/hooks/useProfile'
import { useAuthStore } from '@/stores/authStore'
import { AccountMenuItems } from './AccountMenuItems'

// Phone header: your avatar (opens the account menu), the logo mark, feed settings
export function MobileHeader() {
  const t = useTranslations('shell')
  const user = useAuthStore((state) => state.user)
  const myProfile = useMyProfile()

  return (
    <header className="flex items-center justify-between px-4 pb-1.5 pt-3.5 md:hidden">
      {user ? (
        // Opens the account menu; tapping used to sign out at once, which was easy to do by accident
        <Menu as="div" className="relative">
          <MenuButton aria-label={t('accountMenu')} className="rounded-full">
            <Avatar id={user.id} name={user.display_name || user.username} url={myProfile?.avatar_url ?? user.profile?.avatar_url} size={34} />
          </MenuButton>
          <MenuItems anchor="bottom start" className="z-50 w-64 rounded-2xl border border-line bg-ink p-1 shadow-[0_0_15px_rgba(255,255,255,0.15)] focus:outline-none">
            <AccountMenuItems username={user.username} />
          </MenuItems>
        </Menu>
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

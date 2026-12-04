'use client'

import { Menu, MenuButton, MenuItems } from '@headlessui/react'
import { useTranslations } from 'next-intl'
import { DotsIcon } from '@/components/icons/DotsIcon'
import { Avatar } from '@/components/ui/Avatar'
import { useMyProfile } from '@/hooks/useProfile'
import { useAuthStore } from '@/stores/authStore'
import { AccountMenuItems } from './AccountMenuItems'

// The signed-in person at the bottom of the web nav, with Install app and Sign out
export function AccountMenu() {
  const t = useTranslations('shell')
  const user = useAuthStore((state) => state.user)
  const myProfile = useMyProfile()
  if (!user) return null

  return (
    <Menu as="div" className="relative">
      <MenuButton
        aria-label={t('accountMenu')}
        className="flex w-full items-center gap-3 rounded-full p-2.5 text-left hover:bg-raised"
      >
        <Avatar id={user.id} name={user.display_name || user.username} url={myProfile?.avatar_url ?? user.profile?.avatar_url} size={42} />
        <span className="hidden min-w-0 flex-1 xl:block">
          <span className="block truncate font-bold">{user.display_name || user.username}</span>
          <span className="block truncate text-muted">{t('handle', { username: user.username })}</span>
        </span>
        <span className="hidden text-fg xl:block">
          <DotsIcon />
        </span>
      </MenuButton>
      <MenuItems
        anchor="top start"
        className="z-50 w-64 rounded-2xl border border-line bg-ink p-1 shadow-[0_0_15px_rgba(255,255,255,0.15)] focus:outline-none"
      >
        <AccountMenuItems username={user.username} />
      </MenuItems>
    </Menu>
  )
}

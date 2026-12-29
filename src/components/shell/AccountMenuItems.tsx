'use client'

import { MenuItem } from '@headlessui/react'
import { useTranslations } from 'next-intl'
import { useInstallApp } from '@/hooks/useInstallApp'
import { useSignOut } from '@/hooks/useSignOut'

const item = 'w-full rounded-xl px-4 py-3 text-left font-bold data-[focus]:bg-raised'

// The account menu's items, the same on web and phone: Install app (when possible) and Sign out
export function AccountMenuItems({ username }: { username: string }) {
  const t = useTranslations('shell')
  const tApp = useTranslations('app.install')
  const signOut = useSignOut()
  const installer = useInstallApp()

  return (
    <>
      {installer.available && (
        <MenuItem>
          <button type="button" onClick={() => void installer.install()} className={item}>{tApp('menu')}</button>
        </MenuItem>
      )}
      <MenuItem>
        <button type="button" onClick={signOut} className={item}>{t('signOut', { username })}</button>
      </MenuItem>
    </>
  )
}

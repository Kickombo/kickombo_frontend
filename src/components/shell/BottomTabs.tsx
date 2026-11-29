'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useAuthStore } from '@/stores/authStore'
import { Icon } from '@/components/icons/Icon'
import { MOBILE_TABS, NAV_ITEMS, navHref } from './navItems'
import { UnreadBadge } from '@/components/notifications/UnreadBadge'

// Phone tab bar: Home, Explore, Match Hub, Notifications, Profile
export function BottomTabs() {
  const t = useTranslations('shell')
  const pathname = usePathname()
  const username = useAuthStore((state) => state.user?.username)
  const tabs = MOBILE_TABS.map((key) => NAV_ITEMS.find((item) => item.key === key)!)

  return (
    <nav
      aria-label={t('primary')}
      className="fixed inset-x-0 bottom-0 z-40 flex h-[74px] items-center justify-around border-t border-line bg-ink pb-3.5 md:hidden"
    >
      {tabs.map((item) => {
        const href = navHref(item, username)
        const active = href !== null && pathname.startsWith(href)
        const icon = <Icon name={item.icon} size={26} strokeWidth={active ? 2.4 : 1.7} />
        return href ? (
          <Link key={item.key} href={href} aria-label={t(`nav.${item.key}`)} aria-current={active ? 'page' : undefined}
            className="relative flex h-12 w-12 items-center justify-center text-fg hover:text-fg">
            {icon}
            {item.key === 'notifications' && <UnreadBadge variant="dot" />}
          </Link>
        ) : (
          <span key={item.key} aria-disabled="true" aria-label={t('soonItem', { item: t(`nav.${item.key}`) })}
            className="flex h-12 w-12 items-center justify-center text-line-strong">
            {icon}
          </span>
        )
      })}
    </nav>
  )
}

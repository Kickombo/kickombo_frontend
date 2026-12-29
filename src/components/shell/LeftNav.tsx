'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useAuthStore } from '@/stores/authStore'
import { Icon } from '@/components/icons/Icon'
import { KickMark } from '@/components/ui/KickMark'
import { useComposerStore } from '@/stores/composerStore'
import { AccountMenu } from './AccountMenu'
import { NAV_ITEMS, navHref } from './navItems'
import { SoonTag } from './SoonTag'
import { UnreadBadge } from '@/components/notifications/UnreadBadge'
import { KickIcon } from '@/components/icons/KickIcon'
import { useKickPress } from '@/hooks/useKickPress'

// Web left column: wordmark, navigation, the Kick button and the signed-in account
export function LeftNav() {
  const t = useTranslations('shell')
  const pathname = usePathname()
  const username = useAuthStore((state) => state.user?.username)
  const openComposer = useComposerStore((state) => state.open)
  const kickPress = useKickPress()

  return (
    <nav aria-label={t('primary')} className="sticky top-0 flex h-screen w-[88px] shrink-0 flex-col gap-0.5 overflow-y-auto px-3 py-2 xl:w-[275px] xl:px-4">
      <Link href="/home" aria-label={t('homeLink')} className="kick-trigger mb-1.5 flex items-center gap-2.5 px-3 py-2.5 text-fg hover:text-fg">
        <KickMark size={40} />
        <span className="hidden font-display text-[26px] font-extrabold xl:inline">{t('brand')}</span>
      </Link>

      {NAV_ITEMS.map((item) => {
        const href = navHref(item, username)
        const active = href !== null && pathname.startsWith(href)
        const body = (
          <>
            <span className="relative flex">
              <Icon name={item.icon} size={27} strokeWidth={active ? 2.4 : 1.8} />
              {item.key === 'notifications' && <UnreadBadge variant="count" />}
            </span>
            <span className={`hidden text-xl xl:inline ${active ? 'font-extrabold' : ''}`}>{t(`nav.${item.key}`)}</span>
          </>
        )
        return href ? (
          <Link
            key={item.key}
            href={href}
            aria-current={active ? 'page' : undefined}
            className="flex items-center gap-[18px] rounded-full px-3 py-[11px] text-fg hover:bg-raised hover:text-fg"
          >
            {body}
          </Link>
        ) : (
          <span key={item.key} aria-disabled="true" className="flex items-center gap-[18px] rounded-full px-3 py-[11px] text-muted">
            {body}
            <span className="hidden xl:inline">
              <SoonTag />
            </span>
          </span>
        )
      })}

      <button
        type="button"
        onClick={() => openComposer()}
        {...kickPress}
        aria-label={t('writeKick')}
        className="kick-trigger mt-3.5 flex h-[54px] shrink-0 items-center justify-center gap-2.5 rounded-full bg-accent text-lg font-extrabold text-black hover:brightness-110"
      >
        <KickIcon size={26} />
        <span className="hidden xl:inline">{t('kick')}</span>
      </button>

      <div className="mt-auto">
        <AccountMenu />
      </div>
    </nav>
  )
}

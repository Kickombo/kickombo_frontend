'use client'

import { useTranslations } from 'next-intl'
import { useUnreadCount } from '@/hooks/useUnreadCount'

// On the bell: the number on web (up to 20+), the concept's dot on phones
export function UnreadBadge({ variant }: { variant: 'count' | 'dot' }) {
  const t = useTranslations('notifications')
  const count = useUnreadCount()
  if (count === 0) return null
  const label = <span className="sr-only">{t('unreadBadge', { count })}</span>
  if (variant === 'dot') {
    return (
      <span className="absolute right-[9px] top-[9px] h-2 w-2 rounded-full bg-accent">
        {label}
      </span>
    )
  }
  return (
    <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-black">
      <span aria-hidden="true">{count > 20 ? t('overflow') : count}</span>
      {label}
    </span>
  )
}

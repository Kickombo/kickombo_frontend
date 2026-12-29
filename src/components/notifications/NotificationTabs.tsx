'use client'

import { useTranslations } from 'next-intl'
import type { NotificationFilter } from '@/types/notification'

const TABS: NotificationFilter[] = ['ALL', 'MENTIONS']

// All / Mentions, styled like the feed's tabs
export function NotificationTabs({ value, onChange }: { value: NotificationFilter; onChange: (tab: NotificationFilter) => void }) {
  const t = useTranslations('notifications.tabs')
  return (
    <div role="tablist" className="flex border-b border-line">
      {TABS.map((tab) => (
        <button key={tab} type="button" role="tab" aria-selected={tab === value} onClick={() => onChange(tab)}
          className={`flex h-[54px] flex-1 flex-col items-center justify-end hover:bg-raised ${tab === value ? 'font-bold text-fg' : 'font-medium text-muted'}`}>
          <span className="pb-3">{t(tab)}</span>
          <span className={`h-1 w-14 rounded-sm ${tab === value ? 'bg-accent' : 'bg-transparent'}`} />
        </button>
      ))}
    </div>
  )
}

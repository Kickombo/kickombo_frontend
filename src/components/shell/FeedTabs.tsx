'use client'

import { useTranslations } from 'next-intl'

export type FeedTab = 'FOR_YOU' | 'FOLLOWING' | 'LIVE'

const TABS: FeedTab[] = ['FOR_YOU', 'FOLLOWING', 'LIVE']

interface FeedTabsProps {
  value: FeedTab
  onChange: (tab: FeedTab) => void
}

// For you / Following / Live now, with the concept's accent bar under the active tab
export function FeedTabs({ value, onChange }: FeedTabsProps) {
  const t = useTranslations('feed')

  return (
    <div role="tablist" className="sticky top-0 z-30 flex border-b border-line bg-ink/80 backdrop-blur">
      {TABS.map((tab) => {
        const active = tab === value
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab)}
            className={`flex h-[54px] flex-1 flex-col items-center justify-end hover:bg-raised ${active ? 'font-bold text-fg' : 'font-medium text-muted'}`}
          >
            <span className="flex items-center gap-2 pb-3.5">
              {tab === 'LIVE' && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-live" />}
              {t(`tabs.${tab}`)}
            </span>
            <span className={`h-1 w-14 rounded-sm ${active ? 'bg-accent' : 'bg-transparent'}`} />
          </button>
        )
      })}
    </div>
  )
}

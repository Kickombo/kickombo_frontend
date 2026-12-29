'use client'

import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import { SoonTag } from './SoonTag'

// Web right column: search, then whatever cards the page passes (Live now, Predict & climb...)
export function RightRail({ children }: { children?: React.ReactNode }) {
  const t = useTranslations('shell')

  return (
    <aside className="sticky top-0 hidden h-screen w-[350px] shrink-0 flex-col gap-4 overflow-y-auto px-6 py-2 lg:flex">
      <label className="flex h-[46px] items-center gap-3 rounded-full border border-line bg-raised px-[18px] text-muted">
        <Icon name="search" size={18} strokeWidth={2} />
        <span className="sr-only">{t('search')}</span>
        <input type="search" disabled placeholder={t('searchPlaceholder')} className="min-w-0 flex-1 bg-transparent text-fg outline-none placeholder:text-muted" />
        <SoonTag />
      </label>
      {children}
    </aside>
  )
}

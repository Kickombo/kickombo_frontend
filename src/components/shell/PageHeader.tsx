'use client'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'

// A back arrow and a title, as at the top of the concept's Match Hub
export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  const t = useTranslations('shell')
  const router = useRouter()

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 bg-ink/80 px-3 py-2 backdrop-blur">
      <button type="button" onClick={() => router.back()} aria-label={t('back')}
        className="flex h-10 w-10 items-center justify-center rounded-full text-fg hover:bg-raised">
        <Icon name="back" size={22} strokeWidth={2} />
      </button>
      <div className="min-w-0">
        <h1 className="text-lg font-extrabold leading-tight">{title}</h1>
        {subtitle && <p className="truncate text-xs text-muted">{subtitle}</p>}
      </div>
    </header>
  )
}

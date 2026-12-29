import { useTranslations } from 'next-intl'
import { SoonTag } from '@/components/shell/SoonTag'

// Thread / Stats / Lineups / H2H; only the thread exists in the MVP
export function MatchTabs() {
  const t = useTranslations('match.tabs')
  return (
    <div role="tablist" className="mt-3 flex border-b border-line">
      <button type="button" role="tab" aria-selected="true" className="flex h-11 flex-1 flex-col items-center justify-end font-bold text-fg">
        <span className="pb-2.5">{t('thread')}</span>
        <span className="h-1 w-11 rounded-sm bg-accent" />
      </button>
      {(['stats', 'lineups', 'h2h'] as const).map((tab) => (
        <button key={tab} type="button" role="tab" aria-selected="false" disabled
          className="flex h-11 flex-1 items-center justify-center gap-1 text-muted">
          {t(tab)}
          <span className="hidden sm:inline">
            <SoonTag />
          </span>
        </button>
      ))}
    </div>
  )
}

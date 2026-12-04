import { useTranslations } from 'next-intl'

export function SoonTag() {
  const t = useTranslations('shell')
  return <span className="rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">{t('soon')}</span>
}

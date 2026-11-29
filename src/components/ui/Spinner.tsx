import { useTranslations } from 'next-intl'

export function Spinner() {
  const t = useTranslations('common')
  return (
    <span role="status" aria-label={t('loading')} className="inline-block h-7 w-7 animate-spin rounded-full border-[3px] border-line border-t-accent" />
  )
}

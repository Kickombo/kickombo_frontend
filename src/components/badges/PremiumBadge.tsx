import { useTranslations } from 'next-intl'

// Gold star: the paid plan. Different colour and shape from the verified badge.
export function PremiumBadge() {
  const t = useTranslations('badges')
  const label = t('premium')

  return (
    <svg width="16" height="16" viewBox="0 0 24 24" role="img" aria-label={label} className="inline-block shrink-0 text-badge-premium">
      <title>{label}</title>
      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" fill="currentColor" />
    </svg>
  )
}

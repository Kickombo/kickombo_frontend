import { useTranslations } from 'next-intl'
import type { Verification } from '@/types/membership'

// Blue check in a circle: an earned, admin-granted verification
export function VerifiedBadge({ kind }: { kind: Verification }) {
  const t = useTranslations('badges')
  const label = t('verified', { kind: t(`kinds.${kind}`) })

  return (
    <svg width="16" height="16" viewBox="0 0 24 24" role="img" aria-label={label} className="inline-block shrink-0 text-badge-verified">
      <title>{label}</title>
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path d="M7.5 12.5l3 3 6-6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

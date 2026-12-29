import { useTranslations } from 'next-intl'
import type { Verification } from '@/types/membership'

// Accent circle with a black tick (the concept's verified mark): an earned, admin-granted verification
export function VerifiedBadge({ kind }: { kind: Verification }) {
  const t = useTranslations('badges')
  const label = t('verified', { kind: t(`kinds.${kind}`) })

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" role="img" aria-label={label} className="inline-block shrink-0 text-accent">
      <title>{label}</title>
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path d="M7.5 12.5l3 3 6-6" fill="none" stroke="#000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

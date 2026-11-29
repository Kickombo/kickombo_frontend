import { useTranslations } from 'next-intl'

// The "K" mark: accent square, black condensed K
export function KMark({ size = 40 }: { size?: number }) {
  const t = useTranslations('shell')
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.65), borderRadius: Math.round(size * 0.3) }}
      className="inline-flex items-center justify-center bg-accent font-display font-extrabold text-black"
    >
      {t('mark')}
    </span>
  )
}

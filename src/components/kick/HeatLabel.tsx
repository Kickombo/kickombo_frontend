import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'

// The community's verdict: HOT TAKE, HEATING UP, ON FIRE, with one to three flames
export function HeatLabel({ heat }: { heat: number }) {
  const t = useTranslations('kick.heat')
  if (heat < 1) return null
  const level = Math.min(heat, 3) as 1 | 2 | 3

  return (
    <span className={`ml-2 inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-xs font-bold text-black ${level === 3 ? 'bg-live-text' : 'bg-hot'}`}>
      {Array.from({ length: level }, (_, i) => (
        <Icon key={i} name="hotTake" size={12} strokeWidth={2.4} />
      ))}
      <span className="ml-0.5">{t(String(level) as '1' | '2' | '3')}</span>
    </span>
  )
}

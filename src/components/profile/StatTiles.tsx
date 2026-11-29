import { useTranslations } from 'next-intl'
import type { Profile } from '@/types/profile'

// Credibility, Accuracy, Leaderboard (concept: three tiles under the counts)
export function StatTiles({ stats }: { stats: Profile['prediction_stats'] }) {
  const t = useTranslations('profile.tiles')
  const tile = (value: string, label: string, accent = false) => (
    <div className="rounded-2xl border border-line p-2.5 text-center">
      <div className={`font-display text-[28px] font-extrabold leading-tight ${accent ? 'text-accent' : ''}`}>{value}</div>
      <div className="text-xs text-muted">{label}</div>
    </div>
  )
  return (
    <div className="mt-3.5 grid grid-cols-3 gap-2">
      {tile(stats.is_new ? t('new') : String(Math.round(stats.credibility_score)), t('credibility'), true)}
      {tile(stats.accuracy === null ? t('none') : t('percent', { value: Math.round(stats.accuracy * 100) }), t('accuracy'))}
      {tile(stats.season_rank === null ? t('none') : t('rank', { rank: stats.season_rank }), t('leaderboard'))}
    </div>
  )
}

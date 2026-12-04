'use client'

import { useFormatter, useTranslations } from 'next-intl'

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

// Short times as in the concept: "45m", "2h", "3d", then a date
export function RelativeTime({ iso }: { iso: string }) {
  const t = useTranslations('kick.time')
  const format = useFormatter()
  const date = new Date(iso)
  const age = Date.now() - date.getTime()

  const label =
    age < MINUTE ? t('now')
    : age < HOUR ? t('minutes', { count: Math.floor(age / MINUTE) })
    : age < DAY ? t('hours', { count: Math.floor(age / HOUR) })
    : age < 7 * DAY ? t('days', { count: Math.floor(age / DAY) })
    : format.dateTime(date, { day: 'numeric', month: 'short' })

  return (
    <time dateTime={iso} title={format.dateTime(date, { dateStyle: 'medium', timeStyle: 'short' })}>
      {label}
    </time>
  )
}

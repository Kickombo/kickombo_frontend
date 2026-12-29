'use client'

import { useTranslations } from 'next-intl'
import type { KickMedia } from '@/types/kick'

// One video, or up to four photos laid out like the concept's media cards
const GRID: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-2 grid-rows-2 [&>*:first-child]:row-span-2',
  4: 'grid-cols-2 grid-rows-2',
}

export function KickMediaGrid({ media }: { media: KickMedia[] }) {
  const t = useTranslations('kick.media')
  if (!media.length) return null

  const video = media.find((m) => m.kind === 'VIDEO')
  if (video) {
    return (
      <video
        src={video.url}
        controls
        playsInline
        preload="metadata"
        aria-label={t('video')}
        className="mt-3 max-h-[510px] w-full rounded-2xl border border-line bg-surface"
      />
    )
  }

  const single = media.length === 1
  return (
    <div className={`mt-3 grid gap-0.5 overflow-hidden rounded-2xl border border-line ${GRID[media.length] ?? GRID[4]} ${single ? '' : 'h-[290px]'}`}>
      {media.map((image, index) => (
        // eslint-disable-next-line @next/next/no-img-element -- uploads come from any storage host
        <img
          key={image.id}
          src={image.url}
          alt={t('image', { index: index + 1, count: media.length })}
          loading="lazy"
          className={`h-full w-full object-cover ${single ? 'max-h-[510px]' : ''}`}
        />
      ))}
    </div>
  )
}

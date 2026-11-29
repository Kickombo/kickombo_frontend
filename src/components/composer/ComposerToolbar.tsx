'use client'

import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import type { IconName } from '@/components/icons/paths'

// The concept's tool row; photos, video and the formation board work, the rest say "coming soon"
const SOON_TOOLS: { key: 'prediction' | 'pdf' | 'match' | 'emoji' | 'schedule'; icon: IconName }[] = [
  { key: 'prediction', icon: 'poll' },
  { key: 'pdf', icon: 'pdf' },
  { key: 'match', icon: 'match' },
  { key: 'emoji', icon: 'emoji' },
  { key: 'schedule', icon: 'schedule' },
]

export function ComposerToolbar({ onFiles, onBoard }: { onFiles: (files: File[]) => void; onBoard?: () => void }) {
  const t = useTranslations('composer')
  const input = useRef<HTMLInputElement>(null)
  const tool = 'inline-flex h-9 w-9 items-center justify-center rounded-full'

  return (
    <div className="flex gap-1 text-accent">
      <input
        ref={input}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/quicktime,video/webm"
        className="hidden"
        onChange={(event) => {
          onFiles([...(event.target.files ?? [])])
          event.target.value = ''
        }}
      />
      <button type="button" onClick={() => input.current?.click()} aria-label={t('tools.media')} className={`${tool} hover:bg-accent/10`}>
        <Icon name="image" />
      </button>
      {onBoard && (
        <button type="button" onClick={onBoard} aria-label={t('tools.board')} className={`${tool} hover:bg-accent/10`}>
          <Icon name="board" />
        </button>
      )}
      {SOON_TOOLS.map(({ key, icon }) => (
        <button key={key} type="button" disabled aria-label={t('soonTool', { tool: t(`tools.${key}`) })} className={`${tool} hidden opacity-40 sm:inline-flex`}>
          <Icon name={icon} />
        </button>
      ))}
    </div>
  )
}

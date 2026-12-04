'use client'

import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import type { Attachment } from '@/hooks/useAttachments'

// Thumbnails of the files picked for a kick, with upload state and a remove button
export function AttachmentStrip({ items, onRemove }: { items: Attachment[]; onRemove: (key: string) => void }) {
  const t = useTranslations('composer')
  if (!items.length) return null

  return (
    <div className="flex gap-2 overflow-x-auto">
      {items.map((item) => (
        <div key={item.key} className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-line bg-surface">
          {item.kind === 'VIDEO' ? (
            <video src={item.preview} muted className="h-full w-full object-cover" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- local preview of a picked file
            <img src={item.preview} alt="" className="h-full w-full object-cover" />
          )}
          {item.status !== 'ready' && (
            <span className={`absolute inset-x-0 bottom-0 px-2 py-1 text-xs font-semibold ${item.status === 'failed' ? 'bg-live-strong text-white' : 'bg-black/70 text-fg'}`}>
              {t(item.status === 'failed' ? 'uploadFailed' : 'uploading')}
            </span>
          )}
          <button type="button" onClick={() => onRemove(item.key)} aria-label={t('removeFile')}
            className="absolute right-1.5 top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-fg hover:bg-black">
            <Icon name="close" size={16} strokeWidth={2.2} />
          </button>
        </div>
      ))}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { mediaApi } from '@/lib/api'
import { MediaProbe } from '@/lib/media/MediaProbe'

export interface Attachment {
  key: string
  preview: string
  kind: 'IMAGE' | 'VIDEO'
  status: 'uploading' | 'ready' | 'failed'
  mediaId?: string
  error?: unknown
}

/** Files picked for a kick: each uploads at once, so posting only needs their ids */
export function useAttachments() {
  const [items, setItems] = useState<Attachment[]>([])
  const update = (key: string, change: Partial<Attachment>) =>
    setItems((list) => list.map((item) => (item.key === key ? { ...item, ...change } : item)))

  const add = (files: File[]) => {
    for (const file of files) {
      const key = `${file.name}-${file.size}-${Math.random()}`
      const kind = file.type.startsWith('video/') ? 'VIDEO' : 'IMAGE'
      setItems((list) => [...list, { key, preview: URL.createObjectURL(file), kind, status: 'uploading' }])
      MediaProbe.probe(file)
        .then((info) => mediaApi.upload(file, info))
        .then((mediaId) => update(key, { status: 'ready', mediaId }))
        .catch((error) => update(key, { status: 'failed', error }))
    }
  }

  return {
    items,
    add,
    remove: (key: string) => setItems((list) => list.filter((item) => item.key !== key)),
    clear: () => setItems([]),
    uploading: items.some((item) => item.status === 'uploading'),
    failed: items.find((item) => item.status === 'failed'),
    mediaIds: items.filter((item) => item.status === 'ready').map((item) => item.mediaId!),
  }
}

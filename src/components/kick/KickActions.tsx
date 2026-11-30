'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useFormatter, useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import type { IconName } from '@/components/icons/paths'
import type { Kick } from '@/types/kick'
import { RekickMenu } from './RekickMenu'

interface KickActionsProps {
  kick: Kick
  onLike: () => void
  onRekick: () => void
  onQuote: () => void
}

function Count({ icon, value, active, activeClass }: { icon: IconName; value?: number; active?: boolean; activeClass?: string }) {
  const format = useFormatter()
  return (
    <span className={`inline-flex items-center gap-1.5 ${active ? activeClass : ''}`}>
      <Icon name={icon} size={18} strokeWidth={active ? 2.2 : 1.8} />
      {value !== undefined && value > 0 && format.number(value, { notation: 'compact' })}
    </span>
  )
}

// Reply, rekick, like and share, with counts, as in the concept's action row
export function KickActions({ kick, onLike, onRekick, onQuote }: KickActionsProps) {
  const t = useTranslations('kick.actions')
  const [done, setDone] = useState<'copied' | 'shared' | null>(null)
  const signedIn = kick.viewer !== null
  const liked = kick.viewer?.reaction === 'LIKE'
  const button = 'flex min-h-[44px] items-center rounded-full pr-2 text-sm text-muted hover:text-fg disabled:hover:text-muted'

  // Phones open their share sheet (WhatsApp, Instagram...); elsewhere the link is copied
  const share = async () => {
    const url = `${window.location.origin}/kick/${kick.id}`
    if (navigator.share) {
      const shared = await navigator.share({ url }).then(() => true, () => false)
      if (shared) setDone('shared')
    } else {
      await navigator.clipboard?.writeText(url)
      setDone('copied')
    }
    setTimeout(() => setDone(null), 1500)
  }

  return (
    <div className="mt-1.5 flex max-w-[425px] items-center justify-between">
      <Link href={`/kick/${kick.id}`} aria-label={t('reply', { count: kick.counts.replies })} className={`${button} hover:text-accent`}>
        <Count icon="reply" value={kick.counts.replies} />
      </Link>
      <RekickMenu kick={kick} onRekick={onRekick} onQuote={onQuote} />
      <button type="button" disabled={!signedIn} onClick={onLike} aria-pressed={liked}
        aria-label={t(liked ? 'unlike' : 'like', { count: kick.reactions.like })} className={`${button} hover:text-live-text`}>
        <Count icon="like" value={kick.reactions.like} active={liked} activeClass="text-live-text" />
      </button>
      <span aria-label={t('views', { count: kick.view_count })} role="img" className={`${button} cursor-default hover:text-muted`}>
        <Count icon="views" value={kick.view_count} />
      </span>
      <button type="button" onClick={share} aria-label={t('share')} className={button}>
        <Count icon="share" />
        {done && <span role="status" className="ml-1 text-xs text-accent">{t(done)}</span>}
      </button>
    </div>
  )
}

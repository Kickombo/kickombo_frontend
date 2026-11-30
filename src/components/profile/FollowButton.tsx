'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useFollow } from '@/hooks/useFollow'
import { useNotifyErrors } from '@/hooks/useNotifyErrors'

// Follow, or Following (Unfollow on hover), as on X
export function FollowButton({ userId, following, size = 'md' }: { userId: string; following: boolean; size?: 'sm' | 'md' }) {
  const t = useTranslations('profile')
  const { toggle, busy } = useFollow()
  const run = useNotifyErrors()
  const [hover, setHover] = useState(false)
  const height = size === 'sm' ? 'h-[34px] px-4 text-sm' : 'h-9 px-4'

  return (
    <button
      type="button"
      disabled={busy}
      onClick={(e) => {
        e.preventDefault()
        run(toggle(userId, following))
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`${height} shrink-0 rounded-full font-bold disabled:opacity-60 ${
        following
          ? 'border border-line-strong text-fg hover:border-live-text hover:text-live-text'
          : 'bg-fg text-black hover:bg-fg-soft'
      }`}
    >
      {following ? (hover ? t('unfollow') : t('following')) : t('follow')}
    </button>
  )
}

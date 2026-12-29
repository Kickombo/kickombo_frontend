'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { FormError } from '@/components/auth/FormError'
import { Avatar } from '@/components/ui/Avatar'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import { usePostKick } from '@/hooks/usePostKick'
import { useMyProfile } from '@/hooks/useProfile'
import { useAuthStore } from '@/stores/authStore'
import { KickIcon } from '@/components/icons/KickIcon'
import { useKickPress } from '@/hooks/useKickPress'

// The one-line "Kick into the live thread…" box at the bottom of the Match Hub
export function ThreadComposer({ matchId }: { matchId: string }) {
  const t = useTranslations('match.thread')
  const kickPress = useKickPress()
  const errorMessage = useErrorMessage()
  const user = useAuthStore((state) => state.user)
  const myProfile = useMyProfile()
  const { post, posting } = usePostKick()
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  if (!user) return null

  const send = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!content.trim()) return
    setError('')
    try {
      await post({ content, match_id: matchId })
      setContent('')
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <form onSubmit={send} className="sticky bottom-[74px] border-t border-line bg-ink px-4 pb-4 pt-2.5 md:bottom-0">
      <FormError message={error} />
      <div className="flex items-center gap-2.5">
        <Avatar id={user.id} name={user.display_name || user.username} url={myProfile?.avatar_url ?? user.profile?.avatar_url} size={34} />
        <label className="flex flex-1">
          <span className="sr-only">{t('label')}</span>
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t('placeholder')}
            className="h-10 min-w-0 flex-1 rounded-full border border-line bg-raised px-3.5 text-sm text-fg outline-none placeholder:text-muted focus:border-accent"
          />
        </label>
        <button type="submit" disabled={posting || !content.trim()} aria-label={t('send')} {...kickPress}
          className="kick-trigger flex h-10 w-10 items-center justify-center rounded-full bg-accent text-black disabled:opacity-50">
          <KickIcon size={22} />
        </button>
      </div>
    </form>
  )
}

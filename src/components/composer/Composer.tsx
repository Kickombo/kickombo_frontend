'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { FormError } from '@/components/auth/FormError'
import { Avatar } from '@/components/ui/Avatar'
import { useAttachments } from '@/hooks/useAttachments'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import { usePostKick } from '@/hooks/usePostKick'
import { useMyProfile } from '@/hooks/useProfile'
import { useAuthStore } from '@/stores/authStore'
import { FormationBuilder } from '@/components/board/FormationBuilder'
import { QuotedKick } from '@/components/kick/QuotedKick'
import type { QuotedKick as Quoted } from '@/types/kick'
import { AttachmentStrip } from './AttachmentStrip'
import { ComposerToolbar } from './ComposerToolbar'
import { KickIcon } from '@/components/icons/KickIcon'
import { useKickPress } from '@/hooks/useKickPress'

interface ComposerProps {
  replyToId?: string
  quoting?: Quoted | null
  autoFocus?: boolean
  onPosted?: () => void
}

// Write a kick or a reply: text plus photos or a video (concept: the composer at the top of the web feed)
export function Composer({ replyToId, quoting, autoFocus, onPosted }: ComposerProps) {
  const t = useTranslations('composer')
  const errorMessage = useErrorMessage()
  const user = useAuthStore((state) => state.user)
  const myProfile = useMyProfile()
  const files = useAttachments()
  const { post, posting } = usePostKick()
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [building, setBuilding] = useState(false)
  const kickPress = useKickPress()
  if (!user) return null

  // A quote can stand without text of its own
  const canPost = (content.trim() || files.mediaIds.length || quoting) && !files.uploading && !files.failed && !posting

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    try {
      await post({
        content,
        media_ids: files.mediaIds,
        ...(replyToId && { reply_to_id: replyToId }),
        ...(quoting && { quoted_kick_id: quoting.id }),
      })
      setContent('')
      files.clear()
      onPosted?.()
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <form onSubmit={submit} className="flex gap-3 border-b border-line p-4">
      <Avatar id={user.id} name={user.display_name || user.username} url={myProfile?.avatar_url ?? user.profile?.avatar_url} size={42} />
      <div className="flex min-w-0 flex-1 flex-col gap-3.5">
        <label className="block">
          <span className="sr-only">{t('label')}</span>
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder={t(replyToId ? 'replyPlaceholder' : quoting ? 'quotePlaceholder' : 'placeholder')}
            autoFocus={autoFocus}
            // Dialogs move focus themselves; this marks the box as the one to focus
            data-autofocus={autoFocus || undefined}
            rows={content.split('\n').length > 1 ? 4 : 1}
            className="w-full resize-none bg-transparent py-2 text-[21px] text-fg outline-none placeholder:text-muted"
          />
        </label>
        <FormError message={error || (files.failed ? errorMessage(files.failed.error) : '')} />
        <AttachmentStrip items={files.items} onRemove={files.remove} />
        {quoting && <QuotedKick kick={quoting} />}
        <div className="flex items-center justify-between border-t border-line pt-3">
          {/* Boards are their own posts: not in replies or quotes (decision F6) */}
          <ComposerToolbar onFiles={files.add} onBoard={replyToId || quoting ? undefined : () => setBuilding(true)} />
          <button type="submit" disabled={!canPost} {...kickPress}
            className="kick-trigger flex h-[38px] items-center gap-2 rounded-full bg-fg px-5 font-extrabold text-black disabled:opacity-55">
            {!replyToId && <KickIcon size={20} />}
            {posting ? t('posting') : t(replyToId ? 'reply' : 'post')}
          </button>
        </div>
      </div>
      {building && (
        <FormationBuilder
          open
          initialContent={content}
          onClose={() => setBuilding(false)}
          onPosted={() => {
            setBuilding(false)
            setContent('')
            onPosted?.()
          }}
        />
      )}
    </form>
  )
}

'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import { Avatar } from '@/components/ui/Avatar'
import { useKickActions } from '@/hooks/useKickActions'
import { useAuthStore } from '@/stores/authStore'
import { useComposerStore } from '@/stores/composerStore'
import type { Kick, UserSummary } from '@/types/kick'
import { KickActions } from './KickActions'
import { KickHeader } from './KickHeader'
import { KickMediaGrid } from './KickMediaGrid'
import { KickMenu } from './KickMenu'
import { KickText } from './KickText'
import { FormationBoardView } from '@/components/board/FormationBoardView'
import { PredictionCard } from '@/components/prediction/PredictionCard'
import { QuotedKick } from './QuotedKick'
import { ReactionPills } from './ReactionPills'
import { useNotifyErrors } from '@/hooks/useNotifyErrors'
import { useViewTracking } from '@/hooks/useViewTracking'

interface KickCardProps {
  kick: Kick
  rekickedBy?: UserSummary | null
  // The kick a thread page is about: larger text, no link to itself
  focused?: boolean
  // Inside a thread the conversation is already visible, so "Replying to" is left out
  inThread?: boolean
}

// One kick row, as in the concept's home feed (board: Web / Mobile home feed)
export function KickCard({ kick, rekickedBy, focused = false, inThread = false }: KickCardProps) {
  const t = useTranslations('kick')
  const router = useRouter()
  const viewerId = useAuthStore((state) => state.user?.id)
  const actions = useKickActions(kick)
  const openComposer = useComposerStore((state) => state.open)
  const run = useNotifyErrors()
  // Your own kicks aren't counted, so there's nothing to report for them
  const seen = useViewTracking<HTMLElement>(kick.id, Boolean(viewerId) && !kick.deleted && viewerId !== kick.author?.id)

  if (kick.deleted || !kick.author) {
    return <article className="border-b border-line px-4 py-4 text-muted">{t('deleted')}</article>
  }

  // The whole row opens the thread, except its buttons and links
  const open = (event: React.MouseEvent) => {
    if (focused || (event.target as HTMLElement).closest('a,button,video')) return
    router.push(`/kick/${kick.id}`)
  }

  return (
    <article ref={seen} onClick={open} className={`flex gap-3 border-b border-line px-4 py-3.5 ${focused ? '' : 'cursor-pointer hover:bg-[#080808]'}`}>
      <Link href={`/u/${kick.author.username}`} aria-label={kick.author.display_name} className="shrink-0 self-start">
        <Avatar id={kick.author.id} name={kick.author.display_name} url={kick.author.avatar_url} size={42} />
      </Link>
      <div className="min-w-0 flex-1">
        {rekickedBy && (
          <div className="mb-0.5 flex items-center gap-1.5 text-[13px] text-muted">
            <Icon name="rekick" size={14} strokeWidth={2} />
            {t('rekickedBy', { name: rekickedBy.display_name })}
          </div>
        )}
        <div className="flex items-start">
          <KickHeader author={kick.author} createdAt={kick.created_at} type={kick.type} heat={kick.heat} />
          {viewerId && <KickMenu kickId={kick.id} author={kick.author} isMine={viewerId === kick.author.id} onDelete={() => run(actions.remove())} />}
        </div>
        {kick.reply_to_id && !focused && !inThread && (
          <Link href={`/kick/${kick.reply_to_id}`} className="text-[13px] text-muted hover:text-accent">
            {t('replyingTo')}
          </Link>
        )}
        {kick.content && (
          <div className="mt-1">
            <KickText content={kick.content} large={focused} />
          </div>
        )}
        <KickMediaGrid media={kick.media} />
        <PredictionCard kick={kick} />
        {kick.board && <FormationBoardView board={kick.board} />}
        {kick.quoted_kick && <QuotedKick kick={kick.quoted_kick} />}
        <ReactionPills kick={kick} isAuthor={viewerId === kick.author.id} onToggle={(type) => run(actions.toggleReaction(type))} />
        <KickActions
          kick={kick}
          onLike={() => run(actions.toggleReaction('LIKE'))}
          onRekick={() => run(actions.toggleRekick())}
          onQuote={() => openComposer(kick)}
        />
      </div>
    </article>
  )
}

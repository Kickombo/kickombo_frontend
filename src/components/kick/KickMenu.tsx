'use client'

import { useTranslations } from 'next-intl'
import { MenuAction } from '@/components/safety/MenuAction'
import { MoreMenu } from '@/components/safety/MoreMenu'
import { useNotifyErrors } from '@/hooks/useNotifyErrors'
import { useSafetyActions } from '@/hooks/useSafetyActions'
import { useReportStore } from '@/stores/reportStore'
import type { UserSummary } from '@/types/kick'

interface KickMenuProps {
  kickId: string
  author: UserSummary
  isMine: boolean
  onDelete: () => void
}

// The "…" on a kick: Delete on yours; Mute, Block and Report on everyone else's (backend guide 0011)
export function KickMenu({ kickId, author, isMine, onDelete }: KickMenuProps) {
  const t = useTranslations('kick.actions')
  const ts = useTranslations('safety')
  const safety = useSafetyActions()
  const openReport = useReportStore((state) => state.open)
  const run = useNotifyErrors()

  return (
    <MoreMenu className="-mr-2 -mt-1 ml-auto">
      {isMine ? (
        <MenuAction label={t('delete')} onClick={onDelete} danger />
      ) : (
        <>
          <MenuAction label={ts('mute', { username: author.username })} onClick={() => run(safety.mute(author.id))} />
          <MenuAction label={ts('block', { username: author.username })} onClick={() => run(safety.block(author.id))} danger />
          <MenuAction label={ts('reportKick')} onClick={() => openReport({ kick_id: kickId }, author)} />
        </>
      )}
    </MoreMenu>
  )
}

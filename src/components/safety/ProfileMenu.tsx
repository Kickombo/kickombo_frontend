'use client'

import { useTranslations } from 'next-intl'
import { useNotifyErrors } from '@/hooks/useNotifyErrors'
import { useSafetyActions } from '@/hooks/useSafetyActions'
import { useReportStore } from '@/stores/reportStore'
import type { Profile } from '@/types/profile'
import { MenuAction } from './MenuAction'
import { MoreMenu } from './MoreMenu'

// The "…" beside Follow on someone else's profile
export function ProfileMenu({ profile }: { profile: Profile }) {
  const t = useTranslations('safety')
  const safety = useSafetyActions()
  const run = useNotifyErrors()
  const openReport = useReportStore((state) => state.open)
  const username = { username: profile.username }
  return (
    <MoreMenu className="rounded-full border border-line-strong">
      {profile.muted_by_viewer ? (
        <MenuAction label={t('unmute', username)} onClick={() => run(safety.unmute(profile.id))} />
      ) : (
        <MenuAction label={t('mute', username)} onClick={() => run(safety.mute(profile.id))} />
      )}
      {profile.blocked_by_viewer ? (
        <MenuAction label={t('unblock', username)} onClick={() => run(safety.unblock(profile.id))} />
      ) : (
        <MenuAction label={t('block', username)} onClick={() => run(safety.block(profile.id))} danger />
      )}
      <MenuAction label={t('reportPerson', username)} onClick={() => openReport({ user_id: profile.id }, profile)} />
    </MoreMenu>
  )
}

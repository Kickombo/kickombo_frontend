'use client'

import { useTranslations } from 'next-intl'
import { useNotifyErrors } from '@/hooks/useNotifyErrors'
import { useSafetyActions } from '@/hooks/useSafetyActions'
import type { Profile } from '@/types/profile'

// In place of the tabs on a profile you blocked (decision S8)
export function BlockedProfile({ profile }: { profile: Profile }) {
  const t = useTranslations('safety')
  const safety = useSafetyActions()
  const run = useNotifyErrors()
  return (
    <div className="mt-4 border-t border-line px-8 py-10 text-center">
      <h2 className="text-[26px] font-extrabold">{t('blockedTitle', { username: profile.username })}</h2>
      <p className="mx-auto mt-2 max-w-[340px] text-muted">{t('blockedBody')}</p>
      <button type="button" onClick={() => run(safety.unblock(profile.id))} className="mt-5 h-10 rounded-full bg-fg px-6 font-extrabold text-black">
        {t('unblock', { username: profile.username })}
      </button>
    </div>
  )
}

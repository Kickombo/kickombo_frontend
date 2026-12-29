'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { FormError } from '@/components/auth/FormError'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import { usePredict } from '@/hooks/usePredict'
import type { Match } from '@/types/match'
import { OUTCOMES, isOpen, shareOf } from './outcomeLabel'

// Home / Draw / Away on the Match Hub (concept: the Mobile prediction card's three buttons); yours is outlined
export function PickButtons({ match }: { match: Match }) {
  const t = useTranslations('prediction')
  const errorMessage = useErrorMessage()
  const { predict, withdraw, busy } = usePredict()
  const [error, setError] = useState('')
  const mine = match.my_prediction
  if (!isOpen(match)) return <p className="mt-2 text-sm text-muted">{t('closed')}</p>

  const run = async (action: () => Promise<unknown>) => {
    setError('')
    try {
      await action()
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <div className="mt-3">
      <p className="mb-2 text-sm font-semibold">{mine ? t('yourPick') : t('pickPrompt')}</p>
      <div className="flex gap-1.5">
        {OUTCOMES.map((o) => {
          const picked = mine?.outcome === o
          return (
            <button key={o} type="button" disabled={busy} aria-pressed={picked}
              onClick={() => void run(() => predict({ match_id: match.id, outcome: o }))}
              className={`flex h-[50px] flex-1 flex-col items-center justify-center gap-px rounded-[10px] text-fg disabled:opacity-60 ${picked ? 'border-2 border-accent bg-accent-deep' : 'border border-line bg-raised hover:border-line-strong'}`}>
              <span className={`text-xs ${picked ? 'text-accent' : 'text-muted'}`}>{t(`short.${o}`)}</span>
              <span className="font-bold">{t('percent', { percent: shareOf(match, o) })}</span>
            </button>
          )
        })}
      </div>
      {mine && (
        <div className="mt-2 flex gap-4 text-sm">
          {mine.kick_id ? (
            <span className="text-accent">{t('shared')}</span>
          ) : (
            <button type="button" disabled={busy} onClick={() => void run(() => predict({ match_id: match.id, outcome: mine.outcome, share: true }))}
              className="font-semibold text-accent hover:text-accent-hover">
              {t('share')}
            </button>
          )}
          <button type="button" disabled={busy} onClick={() => void run(() => withdraw(match.id))} className="text-muted hover:text-fg">
            {t('withdraw')}
          </button>
        </div>
      )}
      <FormError message={error} />
    </div>
  )
}

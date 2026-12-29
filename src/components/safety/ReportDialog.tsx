'use client'

import { useState } from 'react'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useTranslations } from 'next-intl'
import { FormError } from '@/components/auth/FormError'
import { Icon } from '@/components/icons/Icon'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import { useSafetyActions } from '@/hooks/useSafetyActions'
import { reportApi, ReportReason } from '@/lib/api'
import { useReportStore } from '@/stores/reportStore'

const REASONS: ReportReason[] = ['SPAM', 'ABUSE', 'HATE', 'MISINFORMATION', 'OTHER']

// Report a kick or a person; afterwards, offer to block or mute them (decision S3). Mounted once in the app shell
export function ReportDialog() {
  const { target, person, close } = useReportStore()
  return target && person ? <ReportForm key={JSON.stringify(target)} onClose={close} /> : null
}

function ReportForm({ onClose }: { onClose: () => void }) {
  const t = useTranslations('safety.report')
  const ts = useTranslations('safety')
  const errorMessage = useErrorMessage()
  const { target, person } = useReportStore()
  const safety = useSafetyActions()
  const [reason, setReason] = useState<ReportReason | null>(null)
  const [details, setDetails] = useState('')
  const [step, setStep] = useState<'form' | 'sending' | 'thanks'>('form')
  const [done, setDone] = useState<'blocked' | 'muted' | null>(null)
  const [error, setError] = useState('')

  const send = async () => {
    if (!reason || !target) return
    setStep('sending')
    setError('')
    try {
      await reportApi.report(target, reason, details)
      setStep('thanks')
    } catch (err) {
      setError(errorMessage(err))
      setStep('form')
    }
  }

  const follow = async (action: 'block' | 'mute') => {
    try {
      await safety[action](person!.id)
      setDone(action === 'block' ? 'blocked' : 'muted')
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <Dialog open onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-[#5b7083]/40" aria-hidden="true" />
      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-start justify-center sm:py-10">
          <DialogPanel className="min-h-full w-full bg-ink sm:min-h-0 sm:max-w-[480px] sm:rounded-2xl">
            <div className="flex items-center gap-4 px-3 py-2">
              <button type="button" onClick={onClose} aria-label={t('close')} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-raised">
                <Icon name="close" size={20} strokeWidth={2} />
              </button>
              <DialogTitle className="text-lg font-extrabold">{step === 'thanks' ? t('thanks') : t('title')}</DialogTitle>
            </div>
            <div className="flex flex-col gap-4 p-4 pt-2">
              <FormError message={error} />
              {step === 'thanks' ? (
                <>
                  <p className="text-muted">{t('thanksBody', { username: person!.username })}</p>
                  {done ? (
                    <p role="status" className="font-bold text-accent">{t(done)}</p>
                  ) : (
                    <div className="flex gap-2">
                      <button type="button" onClick={() => void follow('mute')} className="h-10 flex-1 rounded-full border border-line-strong font-bold hover:bg-raised">
                        {ts('mute', { username: person!.username })}
                      </button>
                      <button type="button" onClick={() => void follow('block')} className="h-10 flex-1 rounded-full border border-live-text font-bold text-live-text hover:bg-live-text/10">
                        {ts('block', { username: person!.username })}
                      </button>
                    </div>
                  )}
                  <button type="button" onClick={onClose} className="h-10 rounded-full bg-fg font-extrabold text-black">{t('done')}</button>
                </>
              ) : (
                <>
                  <fieldset>
                    <legend className="mb-2 font-bold">{t('question')}</legend>
                    <div className="flex flex-col">
                      {REASONS.map((r) => (
                        <label key={r} className="flex cursor-pointer items-center justify-between rounded-xl px-2 py-3 hover:bg-raised">
                          <span>{t(`reasons.${r}`)}</span>
                          <input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} className="h-5 w-5 accent-[#2EE07F]" />
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">{t('details')}</span>
                    <textarea value={details} maxLength={500} onChange={(e) => setDetails(e.target.value)} rows={3} className="input-field resize-none" />
                  </label>
                  <button type="button" disabled={!reason || step === 'sending'} onClick={() => void send()} className="h-10 rounded-full bg-fg font-extrabold text-black disabled:opacity-55">
                    {step === 'sending' ? t('sending') : t('send')}
                  </button>
                </>
              )}
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  )
}

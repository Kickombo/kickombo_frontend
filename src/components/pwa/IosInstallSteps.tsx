'use client'

import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useTranslations } from 'next-intl'
import { KickMark } from '@/components/ui/KickMark'
import { usePwaStore } from '@/stores/pwaStore'

// iPhones have no install button: the two steps in Safari (decision A3)
export function IosInstallSteps() {
  const t = useTranslations('app.install')
  const { iosStepsOpen, setIosStepsOpen } = usePwaStore()
  const close = () => setIosStepsOpen(false)

  return (
    <Dialog open={iosStepsOpen} onClose={close} className="relative z-50">
      <div className="fixed inset-0 bg-[#5b7083]/40" aria-hidden="true" />
      <div className="fixed inset-0 flex items-end justify-center p-4 sm:items-center">
        <DialogPanel className="w-full max-w-[400px] rounded-2xl bg-ink p-6">
          <div className="mb-4 flex items-center gap-3">
            <KickMark size={40} />
            <DialogTitle className="text-lg font-extrabold">{t('iosTitle')}</DialogTitle>
          </div>
          <ol className="mb-5 list-decimal space-y-2 pl-5 text-fg-soft">
            <li>{t('iosStep1')}</li>
            <li>{t('iosStep2')}</li>
          </ol>
          <button type="button" onClick={close} className="h-10 w-full rounded-full bg-fg font-extrabold text-black">{t('close')}</button>
        </DialogPanel>
      </div>
    </Dialog>
  )
}

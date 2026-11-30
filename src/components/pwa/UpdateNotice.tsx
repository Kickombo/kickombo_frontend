'use client'

import { useTranslations } from 'next-intl'
import { usePwaStore } from '@/stores/pwaStore'

// "A new version is ready, Reload": switches when the person chooses, never mid-action (decision A4)
export function UpdateNotice() {
  const t = useTranslations('app.update')
  const worker = usePwaStore((state) => state.waitingWorker)
  if (!worker) return null

  const reload = () => {
    navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload(), { once: true })
    worker.postMessage('activate')
  }

  return (
    <div role="status" className="fixed inset-x-0 bottom-[90px] z-[60] flex justify-center px-4 md:bottom-8">
      <p className="flex max-w-[440px] items-center gap-4 rounded-xl border border-line bg-raised py-2.5 pl-4 pr-2.5 shadow-lg">
        <span>{t('ready')}</span>
        <button type="button" onClick={reload} className="h-9 shrink-0 rounded-full bg-accent px-4 font-extrabold text-black">{t('reload')}</button>
      </p>
    </div>
  )
}

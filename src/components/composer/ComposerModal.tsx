'use client'

import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import { useComposerStore } from '@/stores/composerStore'
import { Composer } from './Composer'

// Opened by the Kick button (web nav) and the "+" button (phone)
export function ComposerModal() {
  const t = useTranslations('composer')
  const { isOpen, quoting, close } = useComposerStore()

  return (
    <Dialog open={isOpen} onClose={close} className="relative z-50">
      <div className="fixed inset-0 bg-[#5b7083]/40" aria-hidden="true" />
      <div className="fixed inset-0 flex items-start justify-center sm:pt-12">
        <DialogPanel className="h-full w-full bg-ink sm:h-auto sm:max-w-[600px] sm:rounded-2xl">
          <div className="flex items-center px-2 pt-2">
            <button type="button" onClick={close} aria-label={t('close')} className="flex h-9 w-9 items-center justify-center rounded-full text-fg hover:bg-raised">
              <Icon name="close" size={20} strokeWidth={2} />
            </button>
            <DialogTitle className="sr-only">{t('label')}</DialogTitle>
          </div>
          <Composer autoFocus quoting={quoting} onPosted={close} />
        </DialogPanel>
      </div>
    </Dialog>
  )
}

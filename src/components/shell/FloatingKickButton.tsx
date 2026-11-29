'use client'

import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import { useComposerStore } from '@/stores/composerStore'

// Phone: the round accent "+" above the tab bar that opens the composer
export function FloatingKickButton() {
  const t = useTranslations('shell')
  const open = useComposerStore((state) => state.open)

  return (
    <button
      type="button"
      onClick={() => open()}
      aria-label={t('writeKick')}
      className="fixed bottom-[92px] right-[18px] z-40 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-accent text-black shadow-[0_6px_18px_rgba(0,0,0,0.6)] md:hidden"
    >
      <Icon name="plus" size={26} strokeWidth={2.4} />
    </button>
  )
}

'use client'

import { useTranslations } from 'next-intl'
import { KickIcon } from '@/components/icons/KickIcon'
import { useKickPress } from '@/hooks/useKickPress'
import { useComposerStore } from '@/stores/composerStore'

// Phone: the round accent "+" above the tab bar that opens the composer
export function FloatingKickButton() {
  const t = useTranslations('shell')
  const open = useComposerStore((state) => state.open)
  const kickPress = useKickPress()

  return (
    <button
      type="button"
      onClick={() => open()}
      {...kickPress}
      aria-label={t('writeKick')}
      className="kick-trigger fixed bottom-[92px] right-[18px] z-40 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-accent text-black shadow-[0_6px_18px_rgba(0,0,0,0.6)] md:hidden"
    >
      <KickIcon size={30} />
    </button>
  )
}

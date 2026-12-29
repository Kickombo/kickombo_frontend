'use client'

import { useEffect, useRef, useState } from 'react'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { useFormatter, useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import type { Kick } from '@/types/kick'

interface RekickMenuProps {
  kick: Kick
  onRekick: () => void
  onQuote: () => void
}

// True for a moment when a kick becomes rekicked (not when it loads already rekicked)
function useTurnOnRekick(rekicked: boolean) {
  const was = useRef(rekicked)
  const [turning, setTurning] = useState(false)
  useEffect(() => {
    if (rekicked && !was.current) {
      setTurning(true)
      const timer = setTimeout(() => setTurning(false), 600)
      was.current = rekicked
      return () => clearTimeout(timer)
    }
    was.current = rekicked
  }, [rekicked])
  return turning
}

// The rekick button opens Rekick (or Undo rekick) and Quote, as on X
export function RekickMenu({ kick, onRekick, onQuote }: RekickMenuProps) {
  const t = useTranslations('kick.actions')
  const format = useFormatter()
  const rekicked = kick.viewer?.rekicked ?? false
  const turning = useTurnOnRekick(rekicked)
  const item = 'flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-bold data-[focus]:bg-raised'

  return (
    <Menu as="div" className="relative">
      <MenuButton
        disabled={!kick.viewer}
        aria-label={t('rekickMenu', { count: kick.counts.rekicks })}
        className={`flex min-h-[44px] items-center gap-1.5 rounded-full pr-2 text-sm hover:text-accent ${rekicked ? 'text-accent' : 'text-muted'}`}
      >
        <Icon name="rekick" size={18} strokeWidth={rekicked ? 2.2 : 1.8} className={turning ? 'rekick-turn' : undefined} />
        {kick.counts.rekicks > 0 && format.number(kick.counts.rekicks, { notation: 'compact' })}
      </MenuButton>
      <MenuItems anchor="bottom start" className="z-50 w-52 rounded-2xl border border-line bg-ink p-1 shadow-[0_0_15px_rgba(255,255,255,0.15)] focus:outline-none">
        <MenuItem>
          <button type="button" onClick={onRekick} className={item}>
            <Icon name="rekick" size={18} />
            {t(rekicked ? 'undoRekickItem' : 'rekickItem')}
          </button>
        </MenuItem>
        <MenuItem>
          <button type="button" onClick={onQuote} className={item}>
            <Icon name="reply" size={18} />
            {t('quote')}
          </button>
        </MenuItem>
      </MenuItems>
    </Menu>
  )
}

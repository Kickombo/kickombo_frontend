'use client'

import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { useTranslations } from 'next-intl'
import { DotsIcon } from '@/components/icons/DotsIcon'

// The "…" menu on your own kicks
export function KickMenu({ onDelete }: { onDelete: () => void }) {
  const t = useTranslations('kick.actions')
  return (
    <Menu as="div" className="relative ml-auto">
      <MenuButton aria-label={t('more')} className="-mr-2 -mt-1 flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-raised hover:text-accent">
        <DotsIcon size={18} />
      </MenuButton>
      <MenuItems anchor="bottom end" className="z-50 w-56 rounded-2xl border border-line bg-ink p-1 shadow-[0_0_15px_rgba(255,255,255,0.15)] focus:outline-none">
        <MenuItem>
          <button type="button" onClick={onDelete} className="w-full rounded-xl px-4 py-3 text-left font-bold text-live-text data-[focus]:bg-raised">
            {t('delete')}
          </button>
        </MenuItem>
      </MenuItems>
    </Menu>
  )
}

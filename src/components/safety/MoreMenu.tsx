import { Menu, MenuButton, MenuItems } from '@headlessui/react'
import { useTranslations } from 'next-intl'
import { DotsIcon } from '@/components/icons/DotsIcon'

// The concept's "…" button and its menu
export function MoreMenu({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const t = useTranslations('safety')
  return (
    <Menu as="div" className={`relative ${className}`}>
      <MenuButton aria-label={t('more')} className="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-raised hover:text-accent">
        <DotsIcon size={18} />
      </MenuButton>
      <MenuItems anchor="bottom end" className="z-50 w-64 rounded-2xl border border-line bg-ink p-1 shadow-[0_0_15px_rgba(255,255,255,0.15)] focus:outline-none">
        {children}
      </MenuItems>
    </Menu>
  )
}

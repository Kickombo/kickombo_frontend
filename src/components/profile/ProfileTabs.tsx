import { useTranslations } from 'next-intl'
import type { ProfileTab } from '@/types/profile'

const TABS: ProfileTab[] = ['KICKS', 'ANALYSIS', 'PREDICTIONS', 'MEDIA']

export function ProfileTabs({ value, onChange }: { value: ProfileTab; onChange: (tab: ProfileTab) => void }) {
  const t = useTranslations('profile.tabs')
  return (
    <div role="tablist" className="mt-3 flex border-b border-line">
      {TABS.map((tab) => (
        <button key={tab} type="button" role="tab" aria-selected={tab === value} onClick={() => onChange(tab)}
          className={`flex h-11 flex-1 flex-col items-center justify-end hover:bg-raised ${tab === value ? 'font-bold text-fg' : 'text-muted'}`}>
          <span className="pb-2.5">{t(tab)}</span>
          <span className={`h-1 w-14 rounded-sm ${tab === value ? 'bg-accent' : 'bg-transparent'}`} />
        </button>
      ))}
    </div>
  )
}

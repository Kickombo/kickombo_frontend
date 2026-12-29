'use client'

import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'

// The banner: your photo, or the concept's pitch markings on green
export function ProfileBanner({ coverUrl }: { coverUrl: string | null }) {
  const t = useTranslations('profile')
  const router = useRouter()
  return (
    <div className="relative h-[120px] shrink-0 overflow-hidden bg-pitch sm:h-[170px]">
      {coverUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- uploads come from any storage host
        <img src={coverUrl} alt="" className="h-full w-full object-cover" />
      ) : (
        <div aria-hidden="true">
          <div className="absolute inset-3 border-2 border-white/20" />
          <div className="absolute inset-y-3 left-1/2 border-l-2 border-white/20" />
          <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/20" />
        </div>
      )}
      <button type="button" onClick={() => router.back()} aria-label={t('back')}
        className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white">
        <Icon name="back" size={20} strokeWidth={2} />
      </button>
    </div>
  )
}

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import type { IconName } from '@/components/icons/paths'
import { KickMark } from '@/components/ui/KickMark'

const FEATURES: { key: 'kicks' | 'predictions' | 'live'; icon: IconName }[] = [
  { key: 'kicks', icon: 'reply' },
  { key: 'predictions', icon: 'predictions' },
  { key: 'live', icon: 'matchHub' },
]

// The signed-out front door, in the concept's dark style: the K mark, a headline, sign up or sign in
export default function Home() {
  const t = useTranslations('home')
  const common = useTranslations('common')

  return (
    <main className="min-h-screen bg-ink text-fg">
      <div className="mx-auto grid min-h-screen max-w-[1280px] items-center gap-12 px-6 py-12 lg:grid-cols-2">
        {/* Hover the big mark and the player takes the shot */}
        <div className="kick-trigger flex justify-center lg:justify-center">
          <KickMark size={220} />
        </div>

        <div>
          <h1 className="mb-6 font-display text-6xl font-extrabold leading-none sm:text-7xl">{t('headline')}</h1>
          <p className="mb-10 max-w-xl text-lg text-fg-soft">{t('tagline')}</p>

          <h2 className="mb-5 text-3xl font-extrabold">{t('joinToday')}</h2>
          <div className="flex max-w-sm flex-col gap-3">
            <Link href="/register" className="btn-primary py-3 text-center text-lg text-black hover:text-black">
              {common('join')}
            </Link>
            <p className="mt-6 font-bold">{t('haveAccount')}</p>
            <Link href="/login" className="rounded-full border border-line-strong py-3 text-center font-bold text-accent hover:bg-accent/10 hover:text-accent">
              {common('signIn')}
            </Link>
          </div>

          <ul className="mt-12 grid gap-6 sm:grid-cols-3">
            {FEATURES.map(({ key, icon }) => (
              <li key={key}>
                <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-raised text-accent">
                  <Icon name={icon} />
                </span>
                <h3 className="font-bold">{t(`features.${key}.title`)}</h3>
                <p className="text-sm text-muted">{t(`features.${key}.body`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  )
}

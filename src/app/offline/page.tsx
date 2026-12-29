import { useTranslations } from 'next-intl'
import { KickMark } from '@/components/ui/KickMark'
import { RetryButton } from './RetryButton'

// Shown by the service worker when a page can't load without a connection (plan 0003, A2)
export default function OfflinePage() {
  const t = useTranslations('app.offline')
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink px-6 text-center text-fg">
      <KickMark size={64} />
      <h1 className="font-display text-4xl font-extrabold">{t('title')}</h1>
      <p className="max-w-[360px] text-muted">{t('body')}</p>
      <RetryButton label={t('retry')} />
    </main>
  )
}

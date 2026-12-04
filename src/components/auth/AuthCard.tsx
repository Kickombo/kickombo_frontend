import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { KickMark } from '@/components/ui/KickMark'

interface AuthCardProps {
  title: string
  subtitle: string
  children: React.ReactNode
}

// The frame of the sign-in, sign-up and account pages, in the concept's dark style
export function AuthCard({ title, subtitle, children }: AuthCardProps) {
  const t = useTranslations('common')

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink p-4 text-fg">
      <div className="w-full max-w-md rounded-2xl border border-line bg-ink p-8 sm:p-10">
        <div className="mb-8 text-center">
          <div className="kick-trigger mb-6 flex justify-center">
            <KickMark size={44} />
          </div>
          <h1 className="mb-2 text-[28px] font-extrabold leading-tight">{title}</h1>
          <p className="text-muted">{subtitle}</p>
        </div>

        {children}

        <div className="mt-6 text-center">
          <Link href="/" className="text-sm text-muted hover:text-fg">
            {t('backHome')}
          </Link>
        </div>
      </div>
    </div>
  )
}

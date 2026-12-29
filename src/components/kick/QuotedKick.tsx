import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Avatar } from '@/components/ui/Avatar'
import type { QuotedKick as Quoted } from '@/types/kick'
import { KickHeader } from './KickHeader'
import { KickMediaGrid } from './KickMediaGrid'
import { KickText } from './KickText'

// The kick being quoted, as a bordered card inside the quote
export function QuotedKick({ kick }: { kick: Quoted }) {
  const t = useTranslations('kick')

  if (kick.deleted || !kick.author) {
    return <div className="mt-3 rounded-2xl border border-line px-4 py-3 text-muted">{t('deleted')}</div>
  }
  return (
    <Link href={`/kick/${kick.id}`} className="mt-3 block rounded-2xl border border-line px-3.5 py-3 text-fg hover:bg-surface hover:text-fg">
      <div className="flex items-center gap-2">
        <Avatar id={kick.author.id} name={kick.author.display_name} url={kick.author.avatar_url} size={22} />
        <KickHeader author={kick.author} createdAt={kick.created_at} type="STANDARD" linkName={false} />
      </div>
      {kick.content && (
        <div className="mt-1">
          <KickText content={kick.content} />
        </div>
      )}
      <KickMediaGrid media={kick.media} />
    </Link>
  )
}

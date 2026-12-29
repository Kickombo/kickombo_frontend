'use client'

import { use, useState } from 'react'
import { useTranslations } from 'next-intl'
import { EditProfileDialog } from '@/components/profile/EditProfileDialog'
import { BlockedProfile } from '@/components/safety/BlockedProfile'
import { ProfileBanner } from '@/components/profile/ProfileBanner'
import { ProfileHeader } from '@/components/profile/ProfileHeader'
import { ProfileTabContent } from '@/components/profile/ProfileTabContent'
import { ProfileTabs } from '@/components/profile/ProfileTabs'
import { AppShell } from '@/components/shell/AppShell'
import { PageHeader } from '@/components/shell/PageHeader'
import { Spinner } from '@/components/ui/Spinner'
import { useProfile } from '@/hooks/useProfile'
import { useRequireAuth } from '@/hooks/useRequireAuth'
import type { ProfileTab } from '@/types/profile'

// A profile (concept board: Mobile Profile)
export default function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = use(params)
  const t = useTranslations('profile')
  const user = useRequireAuth()
  const { profile, loading } = useProfile(decodeURIComponent(username))
  const [tab, setTab] = useState<ProfileTab>('KICKS')
  const [editing, setEditing] = useState(false)
  if (!user) return null

  if (!profile) {
    return (
      <AppShell>
        <PageHeader title={t('handle', { username })} />
        {loading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : (
          <p className="px-4 py-10 text-center text-muted">{t('notFound')}</p>
        )}
      </AppShell>
    )
  }

  return (
    <AppShell>
      <ProfileBanner coverUrl={profile.cover_url} />
      <ProfileHeader profile={profile} onEdit={() => setEditing(true)} />
      {profile.blocked_by_viewer ? (
        <BlockedProfile profile={profile} />
      ) : (
        <>
          <ProfileTabs value={tab} onChange={setTab} />
          <ProfileTabContent key={tab} userId={profile.id} tab={tab} />
        </>
      )}
      {editing && <EditProfileDialog profile={profile} open onClose={() => setEditing(false)} />}
    </AppShell>
  )
}

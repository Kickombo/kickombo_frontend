'use client'

import { useState } from 'react'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useTranslations } from 'next-intl'
import { FormError } from '@/components/auth/FormError'
import { Icon } from '@/components/icons/Icon'
import { Avatar } from '@/components/ui/Avatar'
import { useEditProfile } from '@/hooks/useEditProfile'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import type { Team } from '@/types/match'
import type { Profile } from '@/types/profile'
import { ClubPicker } from './ClubPicker'

interface EditProfileDialogProps {
  profile: Profile
  open: boolean
  onClose: () => void
}

// Edit your name, bio, location, website, photos and favourite clubs (backend guide 0008)
export function EditProfileDialog({ profile, open, onClose }: EditProfileDialogProps) {
  const t = useTranslations('profile.edit')
  const errorMessage = useErrorMessage()
  const edit = useEditProfile()
  const [form, setForm] = useState({ display_name: profile.display_name, bio: profile.bio ?? '', location: profile.location ?? '', website: profile.website ?? '' })
  const [clubs, setClubs] = useState<Team[]>(profile.favourite_teams)
  const [busy, setBusy] = useState<'save' | 'avatar' | 'cover' | null>(null)
  const [error, setError] = useState('')

  const run = async (kind: 'save' | 'avatar' | 'cover', action: () => Promise<unknown>) => {
    setBusy(kind)
    setError('')
    try {
      await action()
      if (kind === 'save') onClose()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(null)
    }
  }

  const save = () =>
    run('save', async () => {
      await edit.update(form)
      const changed = clubs.map((c) => c.id).join() !== profile.favourite_teams.map((c) => c.id).join()
      if (changed) await edit.teams(clubs.map((c) => c.id))
    })

  const picker = (kind: 'avatar' | 'cover', label: string) => (
    <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong px-3.5 py-1.5 text-sm font-bold hover:bg-raised">
      <Icon name="image" size={16} />
      {busy === kind ? t('uploading') : label}
      <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" disabled={busy !== null}
        onChange={(e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (file) void run(kind, () => edit[kind](file))
        }} />
    </label>
  )

  const field = (key: keyof typeof form, label: string, multiline = false) => (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{t(label as 'bio')}</span>
      {multiline ? (
        <textarea value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} rows={3} className="input-field resize-none" />
      ) : (
        <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="input-field" />
      )}
    </label>
  )

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-[#5b7083]/40" aria-hidden="true" />
      {/* The scroller has no padding, so the sticky header sticks at its very top */}
      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-start justify-center sm:py-10">
        <DialogPanel className="min-h-full w-full bg-ink sm:min-h-0 sm:max-w-[600px] sm:rounded-2xl">
          <div className="sticky top-0 z-10 flex items-center gap-4 bg-ink/90 px-3 py-2 backdrop-blur">
            <button type="button" onClick={onClose} aria-label={t('close')} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-raised">
              <Icon name="close" size={20} strokeWidth={2} />
            </button>
            <DialogTitle className="flex-1 text-lg font-extrabold">{t('title')}</DialogTitle>
            <button type="button" onClick={() => void save()} disabled={busy !== null} className="h-9 rounded-full bg-fg px-4 font-bold text-black disabled:opacity-60">
              {busy === 'save' ? t('saving') : t('save')}
            </button>
          </div>
          <div className="flex flex-col gap-5 p-4">
            <FormError message={error} />
            <div className="flex flex-wrap items-center gap-3">
              <Avatar id={profile.id} name={profile.display_name} url={profile.avatar_url} size={64} />
              {picker('avatar', t('changeAvatar'))}
              {picker('cover', t('changeCover'))}
            </div>
            {field('display_name', 'displayName')}
            {field('bio', 'bio', true)}
            {field('location', 'location')}
            {field('website', 'website')}
            <ClubPicker value={clubs} onChange={setClubs} />
          </div>
        </DialogPanel>
        </div>
      </div>
    </Dialog>
  )
}

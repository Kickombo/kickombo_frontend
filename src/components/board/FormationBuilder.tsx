'use client'

import { useEffect, useState } from 'react'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useQuery } from '@apollo/client/react'
import { useTranslations } from 'next-intl'
import { FormError } from '@/components/auth/FormError'
import { Icon } from '@/components/icons/Icon'
import { ClubPicker } from '@/components/profile/ClubPicker'
import { FORMATION_PRESETS } from '@/graphql/analysis/documents'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import { useFormationDraft } from '@/hooks/useFormationDraft'
import { usePostFormation } from '@/hooks/usePostFormation'
import { BuilderPitch } from './BuilderPitch'
import { ShapePicker } from './ShapePicker'
import { SlotEditor } from './SlotEditor'
import { KickIcon } from '@/components/icons/KickIcon'
import { useKickPress } from '@/hooks/useKickPress'

interface FormationBuilderProps {
  open: boolean
  initialContent: string
  onClose: () => void
  onPosted: () => void
}

// Build a formation and post it as an analysis kick (backend guide 0009)
export function FormationBuilder({ open, initialContent, onClose, onPosted }: FormationBuilderProps) {
  const t = useTranslations('board')
  const errorMessage = useErrorMessage()
  const { data } = useQuery(FORMATION_PRESETS, { skip: !open })
  const presets = data?.formationPresets ?? []
  const draft = useFormationDraft()
  const { post, posting } = usePostFormation()
  const [content, setContent] = useState(initialContent)
  const [error, setError] = useState('')
  const kickPress = useKickPress()

  // Start from the first shape the server offers
  const first = presets[0]
  const { formation, pickShape } = draft
  useEffect(() => {
    if (first && !formation) pickShape(first)
  }, [first, formation, pickShape])

  const selected = draft.slots.find((s) => s.index === draft.selected)
  const canPost = Boolean(draft.input) && !draft.hasDuplicateNumbers && !posting

  const submit = async () => {
    if (!draft.input) return
    setError('')
    try {
      await post(draft.input, content)
      onPosted()
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-[#5b7083]/40" aria-hidden="true" />
      {/* The scroller has no padding, so the sticky header sticks at its very top */}
      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-start justify-center sm:py-10">
          <DialogPanel className="min-h-full w-full bg-ink sm:min-h-0 sm:max-w-[640px] sm:rounded-2xl">
            <div className="sticky top-0 z-10 flex items-center gap-4 bg-ink/90 px-3 py-2 backdrop-blur sm:rounded-t-2xl">
              <button type="button" onClick={onClose} aria-label={t('close')} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-raised">
                <Icon name="close" size={20} strokeWidth={2} />
              </button>
              <DialogTitle className="flex-1 text-lg font-extrabold">{t('title')}</DialogTitle>
              <button type="button" onClick={() => void submit()} disabled={!canPost} {...kickPress}
                className="kick-trigger flex h-9 items-center gap-2 rounded-full bg-fg px-5 font-extrabold text-black disabled:opacity-55">
                <KickIcon size={20} />
                {posting ? t('posting') : t('post')}
              </button>
            </div>

            <div className="flex flex-col gap-4 p-4">
              <FormError message={error} />
              {presets.length ? (
                <ShapePicker presets={presets} value={draft.formation} onPick={draft.pickShape} />
              ) : (
                <p className="text-muted">{t('loading')}</p>
              )}
              <div>
                <BuilderPitch
                  slots={draft.slots}
                  teamColor={draft.team?.primary_color ?? null}
                  selected={draft.selected}
                  onMove={(index, x, y) => draft.update(index, { x, y })}
                  onSelect={(index) => draft.setSelected(index)}
                />
                <p className="mt-1.5 text-[13px] text-muted">{t('pitchHelp')}</p>
              </div>
              {selected && (
                <SlotEditor slot={selected} numberTaken={draft.numberTaken(selected.index, selected.shirt_number)} onChange={(change) => draft.update(selected.index, change)} />
              )}
              <ClubPicker label={t('team')} value={draft.team ? [draft.team] : []} onChange={(teams) => draft.setTeam(teams.at(-1) ?? null)} />
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">{t('caption')}</span>
                <input value={draft.caption} maxLength={40} onChange={(e) => draft.setCaption(e.target.value)} placeholder={t('captionPlaceholder')} className="input-field" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">{t('take')}</span>
                <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={3} placeholder={t('takePlaceholder')} className="input-field resize-none" />
              </label>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  )
}

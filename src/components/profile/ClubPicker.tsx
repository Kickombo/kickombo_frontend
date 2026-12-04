'use client'

import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import { useTranslations } from 'next-intl'
import { Icon } from '@/components/icons/Icon'
import { TeamBadge } from '@/components/match/TeamBadge'
import { SEARCH_TEAMS } from '@/graphql/profiles/documents'
import type { Team } from '@/types/match'

interface ClubPickerProps {
  value: Team[]
  onChange: (teams: Team[]) => void
  /** Defaults to "Favourite clubs" */
  label?: string
}

// Chosen clubs as chips, with a search to add more (the server enforces the limit)
export function ClubPicker({ value, onChange, label }: ClubPickerProps) {
  const t = useTranslations('profile.edit')
  const [query, setQuery] = useState('')
  const { data } = useQuery(SEARCH_TEAMS, { variables: { query }, skip: query.trim().length < 2 })
  const results = (data?.searchTeams ?? []).filter((team) => !value.some((v) => v.id === team.id))

  return (
    <div>
      <span className="mb-2 block text-sm font-semibold">{label ?? t('clubs')}</span>
      <div className="mb-2 flex flex-wrap gap-1.5">
        {value.map((team) => (
          <span key={team.id} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-raised pl-1 pr-1 text-[13px] font-semibold">
            <TeamBadge team={team} size={22} />
            {team.name}
            <button type="button" onClick={() => onChange(value.filter((v) => v.id !== team.id))} aria-label={t('removeClub', { club: team.name })}
              className="flex h-6 w-6 items-center justify-center rounded-full text-muted hover:text-fg">
              <Icon name="close" size={14} strokeWidth={2.2} />
            </button>
          </span>
        ))}
      </div>
      <label className="block">
        <span className="sr-only">{t('searchClubs')}</span>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('searchClubs')} className="input-field" />
      </label>
      {results.length > 0 && (
        <ul className="mt-1 overflow-hidden rounded-xl border border-line">
          {results.map((team) => (
            <li key={team.id}>
              <button type="button" onClick={() => { onChange([...value, team]); setQuery('') }} aria-label={t('addClub', { club: team.name })}
                className="flex w-full items-center gap-2.5 px-3 py-2 text-left hover:bg-raised">
                <TeamBadge team={team} size={26} />
                <span className="font-semibold">{team.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

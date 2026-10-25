'use client'

import { useTranslations } from 'next-intl'
import { AppError, ErrorKey } from '@/lib/errors/AppError'

/**
 * Turns any thrown error into text in the user's language: the code's entry
 * in the `errors` catalogue, else the backend's own message, else a generic one.
 */
export function useErrorMessage() {
  const t = useTranslations('errors')

  return (error: unknown): string => {
    if (!(error instanceof AppError)) return t('UNKNOWN')
    const key = error.code as ErrorKey
    if (t.has(key)) return t(key, error.params)
    return error.message !== error.code ? error.message : t('UNKNOWN')
  }
}

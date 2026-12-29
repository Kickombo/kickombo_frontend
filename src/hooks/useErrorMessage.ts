'use client'

import { CombinedGraphQLErrors } from '@apollo/client/errors'
import { useTranslations } from 'next-intl'
import { ApiError } from '@/lib/api/ApiError'
import { AppError, ErrorKey } from '@/lib/errors/AppError'

interface Described {
  code: string
  params: Record<string, string | number>
  message: string
}

// A rate limit says how long to wait; the message shows it in minutes
const paramsFrom = (details: unknown): Record<string, number> => {
  const seconds = (details as { retry_after_seconds?: unknown } | undefined)?.retry_after_seconds
  return typeof seconds === 'number' ? { minutes: Math.max(1, Math.ceil(seconds / 60)) } : {}
}

// REST failures arrive as AppError; GraphQL failures as Apollo's CombinedGraphQLErrors with the code in extensions
const describe = (error: unknown): Described | null => {
  if (error instanceof ApiError) return { code: error.code, params: { ...error.params, ...paramsFrom(error.details) }, message: error.message }
  if (error instanceof AppError) return { code: error.code, params: error.params, message: error.message }
  if (CombinedGraphQLErrors.is(error) && error.errors.length) {
    const first = error.errors[0]
    const code = typeof first.extensions?.code === 'string' ? first.extensions.code : ''
    return { code, params: paramsFrom(first.extensions?.details), message: first.message }
  }
  return null
}

/**
 * Turns any thrown error into text in the user's language: the code's entry
 * in the `errors` catalogue, else the backend's own message (already in the
 * user's language), else a generic one (frontend guide 0002).
 */
export function useErrorMessage() {
  const t = useTranslations('errors')

  return (error: unknown): string => {
    const described = describe(error)
    if (!described) return t('UNKNOWN')
    const key = described.code as ErrorKey
    if (described.code && t.has(key)) {
      try {
        return t(key, described.params)
      } catch {
        // The catalogue text needs a value only the backend's message has (e.g. a limit)
      }
    }
    return described.message && described.message !== described.code ? described.message : t('UNKNOWN')
  }
}

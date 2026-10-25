import type en from '@/messages/en'

// Any key of the `errors` catalogue: backend error codes plus client-side ones
export type ErrorKey = keyof (typeof en)['errors']

/**
 * An error the UI knows how to explain: `code` picks the message from the
 * `errors` catalogue, `params` fills its placeholders.
 */
export class AppError extends Error {
  constructor(
    readonly code: ErrorKey | string,
    readonly params: Record<string, string | number> = {},
    fallbackMessage = ''
  ) {
    super(fallbackMessage || code)
    this.name = 'AppError'
  }
}

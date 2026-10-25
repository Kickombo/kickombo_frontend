export const LOCALES = ['en'] as const
export type AppLocale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: AppLocale = 'en'
export const LOCALE_COOKIE = 'NEXT_LOCALE'

export function isLocale(value: string | undefined): value is AppLocale {
  return !!value && (LOCALES as readonly string[]).includes(value)
}

// Best supported locale for an Accept-Language header ("fr-CA,fr;q=0.9,en;q=0.8")
export function localeFromHeader(acceptLanguage: string | null): AppLocale {
  const requested = (acceptLanguage ?? '')
    .split(',')
    .map((part) => part.split(';')[0].trim().toLowerCase().split('-')[0])
  return requested.find(isLocale) ?? DEFAULT_LOCALE
}

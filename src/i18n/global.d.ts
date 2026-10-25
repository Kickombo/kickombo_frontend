import en from '@/messages/en'
import { AppLocale } from './config'

// Typed translations: t('auth.login.title') is checked against the English catalogue
declare module 'next-intl' {
  interface AppConfig {
    Locale: AppLocale
    Messages: typeof en
  }
}

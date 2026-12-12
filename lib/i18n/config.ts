export const LOCALES = ['hu', 'en', 'de'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'hu'

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value)

export const LOCALE_META: Record<
  Locale,
  { code: string; label: string; ogLocale: string; htmlLang: string }
> = {
  hu: {
    code: 'HU',
    label: 'Magyar',
    ogLocale: 'hu_HU',
    htmlLang: 'hu',
  },
  en: {
    code: 'EN',
    label: 'English',
    ogLocale: 'en_US',
    htmlLang: 'en',
  },
  de: {
    code: 'DE',
    label: 'Deutsch',
    ogLocale: 'de_DE',
    htmlLang: 'de',
  },
}

'use client'

import { useEffect } from 'react'
import { LOCALE_META, type Locale } from '@/lib/i18n/config'

export function HtmlLang({ lang }: { lang: Locale }) {
  useEffect(() => {
    document.documentElement.lang = LOCALE_META[lang].htmlLang
  }, [lang])

  return null
}

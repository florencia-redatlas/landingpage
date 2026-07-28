'use client'

import { createContext, useContext, useMemo, useState } from 'react'
import { translations, countryHero, Lang, Translations } from '@/i18n'

export type Country = 'PR' | 'CO'

type LanguageContextType = {
  lang: Lang
  country: Country
  t: Translations
  setLang: (lang: Lang) => void
  setCountry: (country: Country) => void
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  country: 'PR',
  t: translations.en,
  setLang: () => {},
  setCountry: () => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang]       = useState<Lang>('en')
  const [country, setCountry] = useState<Country>('PR')

  const t = useMemo<Translations>(() => ({
    ...translations[lang],
    hero: countryHero[country][lang],
  }), [lang, country])

  return (
    <LanguageContext.Provider value={{ lang, country, t, setLang, setCountry }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)

'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { dictionaries, type Dict } from '@/lib/i18n'
import type { Lang } from '@/lib/site-config'

type SiteContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Dict
  selected: string[]
  toggleService: (id: string) => void
  addService: (id: string) => void
  removeService: (id: string) => void
  clearServices: () => void
  privacyOpen: boolean
  setPrivacyOpen: (open: boolean) => void
}

const SiteContext = createContext<SiteContextValue | null>(null)
const LANG_KEY = 'stoshka-lang'

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('ru')
  const [selected, setSelected] = useState<string[]>([])
  const [privacyOpen, setPrivacyOpen] = useState(false)

  useEffect(() => {
    const stored = window.localStorage.getItem(LANG_KEY)
    if (stored === 'kz' || stored === 'ru') setLangState(stored)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'kz' ? 'kk' : 'ru'
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    window.localStorage.setItem(LANG_KEY, next)
  }, [])

  const toggleService = useCallback(
    (id: string) => setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id])),
    [],
  )
  const addService = useCallback((id: string) => setSelected((prev) => (prev.includes(id) ? prev : [...prev, id])), [])
  const removeService = useCallback((id: string) => setSelected((prev) => prev.filter((s) => s !== id)), [])
  const clearServices = useCallback(() => setSelected([]), [])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: dictionaries[lang],
      selected,
      toggleService,
      addService,
      removeService,
      clearServices,
      privacyOpen,
      setPrivacyOpen,
    }),
    [lang, setLang, selected, toggleService, addService, removeService, clearServices, privacyOpen],
  )

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSite must be used within SiteProvider')
  return ctx
}

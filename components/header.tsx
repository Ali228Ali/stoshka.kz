'use client'

import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { company } from '@/lib/site-config'
import { btnPrimary, external, shell } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { useSite } from './site-context'
import { WorkStatus } from './work-status'

type Theme = 'dark' | 'light'

function useHeaderTheme() {
  const [theme, setTheme] = useState<Theme>('dark')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const probe = 32
      let next: Theme = 'dark'
      for (const section of document.querySelectorAll<HTMLElement>('[data-header]')) {
        const rect = section.getBoundingClientRect()
        if (rect.top <= probe && rect.bottom > probe) {
          next = section.dataset.header === 'light' ? 'light' : 'dark'
          break
        }
      }
      setTheme(next)
      setScrolled(window.scrollY > 8)
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return { theme, scrolled }
}

function LangSwitch({ tone }: { tone: Theme }) {
  const { lang, setLang, t } = useSite()
  return (
    <div role="group" aria-label={t.nav.langLabel} className="flex items-center text-sm font-semibold">
      {(['ru', 'kz'] as const).map((code, index) => (
        <span key={code} className="flex items-center">
          {index > 0 && (
            <span aria-hidden="true" className={tone === 'dark' ? 'text-fog' : 'text-ink-muted'}>
              /
            </span>
          )}
          <button
            type="button"
            aria-pressed={lang === code}
            onClick={() => setLang(code)}
            className={cn(
              'px-1.5 py-2 uppercase transition-[color] duration-200',
              lang === code
                ? tone === 'dark'
                  ? 'text-concrete'
                  : 'text-graphite'
                : tone === 'dark'
                  ? 'text-fog hover:text-concrete'
                  : 'text-ink-muted hover:text-graphite',
            )}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  )
}

export function Header() {
  const { t } = useSite()
  const { theme, scrolled } = useHeaderTheme()
  const menuRef = useRef<HTMLDialogElement>(null)
  const dark = theme === 'dark'

  const links = [
    { href: '#services', label: t.nav.services },
    { href: '#standards', label: t.nav.standards },
    { href: '#cases', label: t.nav.cases },
    { href: '#contacts', label: t.nav.contacts },
  ]

  return (
    <header
      suppressHydrationWarning
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,color] duration-300',
        dark
          ? scrolled
            ? 'border-concrete/10 bg-graphite/85 text-concrete backdrop-blur-md'
            : 'border-transparent bg-transparent text-concrete'
          : 'border-graphite/10 bg-concrete/90 text-graphite backdrop-blur-md',
      )}
    >
      <div className={cn(shell, 'flex h-16 items-center justify-between gap-6')}>
        <a href="#top" className="text-lg font-bold tracking-tight md:text-xl" aria-label="Stoshka.kz — на главную">
          STOSHKA<span className="text-signal">.</span>KZ
        </a>

        <nav aria-label="Основное меню" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[15px] font-medium">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    'transition-[color] duration-200',
                    dark ? 'text-fog hover:text-concrete' : 'text-ink-muted hover:text-graphite',
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <LangSwitch tone={theme} />
          <WorkStatus tone={theme} className="hidden xl:flex" />
          <a href={`tel:${company.phones.main.tel}`} className="hidden text-[15px] font-semibold md:block">
            {company.phones.main.display}
          </a>
          <button
            type="button"
            onClick={() => menuRef.current?.showModal()}
            className="-mr-2 flex size-11 items-center justify-center lg:hidden"
            aria-label={t.nav.menu}
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        aria-label={t.nav.menu}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-graphite p-0 text-concrete backdrop:bg-graphite/60"
      >
        <div className={cn(shell, 'flex h-full flex-col')}>
          <div className="flex h-16 items-center justify-between">
            <span className="text-lg font-bold tracking-tight">
              STOSHKA<span className="text-signal">.</span>KZ
            </span>
            <button
              type="button"
              onClick={() => menuRef.current?.close()}
              className="-mr-2 flex size-11 items-center justify-center"
              aria-label={t.nav.close}
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Мобильное меню" className="flex-1 border-t border-concrete/15">
            <ul>
              {links.map((link) => (
                <li key={link.href} className="border-b border-concrete/15">
                  <a
                    href={link.href}
                    onClick={() => menuRef.current?.close()}
                    className="block py-5 text-4xl font-semibold tracking-tighter"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-3 pb-8">
            <WorkStatus />
            <a href={`tel:${company.phones.main.tel}`} className="text-2xl font-semibold">
              {company.phones.main.display}
            </a>
            <a href={company.whatsapp} {...external} className={cn(btnPrimary, 'w-full')}>
              WhatsApp
            </a>
          </div>
        </div>
      </dialog>
    </header>
  )
}

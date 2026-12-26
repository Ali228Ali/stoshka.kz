'use client'

import { useRef } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { company, hoursLabel } from '@/lib/site-config'
import { btnGhostDark, btnPrimary, external, shell } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { Magnetic, MaskTitle, useReveal } from './motion'
import { useSite } from './site-context'
import { WorkStatus } from './work-status'

const rowLabel = 'text-xs font-semibold uppercase tracking-[0.14em] text-fog'

export function Contacts() {
  const { t, lang, setPrivacyOpen } = useSite()
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} id="contacts" data-header="dark" aria-labelledby="contacts-title" className="bg-graphite text-concrete">
      <div className={cn(shell, 'pt-20 md:pt-28')}>
        <div className="flex flex-col gap-6 border-b border-concrete/15 pb-10 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <p className={rowLabel}>{t.contacts.title}</p>
            <MaskTitle
              id="contacts-title"
              lines={[company.addressShort[lang]]}
              className="text-[clamp(2.6rem,9vw,8.5rem)] font-semibold leading-[0.9] tracking-tighter"
            />
          </div>
          <WorkStatus />
        </div>

        <div className="grid md:grid-cols-3">
          <dl data-reveal className="flex flex-col gap-3 border-b border-concrete/15 py-8 md:border-b-0 md:pr-8">
            <dt className={rowLabel}>{t.contacts.address}</dt>
            <dd className="text-lg font-medium">{company.address[lang]}</dd>
          </dl>
          <dl data-reveal className="flex flex-col gap-3 border-b border-concrete/15 py-8 md:border-b-0 md:border-l md:px-8">
            <dt className={rowLabel}>{t.contacts.schedule}</dt>
            <dd className="flex flex-col gap-1 text-lg font-medium">
              <span>
                {t.contacts.weekdays} <span className="tabular-nums">{hoursLabel}</span>
              </span>
              <span className="text-fog">
                {t.contacts.weekend}: {t.contacts.weekendValue}
              </span>
            </dd>
          </dl>
          <div data-reveal className="flex flex-col gap-5 py-8 md:border-l md:pl-8">
            <div className="flex flex-col gap-1">
              <span className={rowLabel}>{t.contacts.mainPhone}</span>
              <a href={`tel:${company.phones.main.tel}`} className="text-2xl font-semibold tracking-tight hover:text-signal">
                {company.phones.main.display}
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className={rowLabel}>{t.contacts.reservePhone}</span>
              <a href={`tel:${company.phones.reserve.tel}`} className="text-2xl font-semibold tracking-tight hover:text-signal">
                {company.phones.reserve.display}
              </a>
            </div>
          </div>
        </div>

        <div data-reveal className="grid gap-3 border-t border-concrete/15 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <Magnetic>
            <a href={company.whatsapp} {...external} className={cn(btnPrimary, 'w-full')}>
              WhatsApp
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Magnetic>
          <a href={company.instagram.url} {...external} className={btnGhostDark}>
            Instagram
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <a href={company.twoGis} {...external} className={btnGhostDark}>
            2GIS
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <a href={`tel:${company.phones.main.tel}`} className={btnGhostDark}>
            {t.hero.call}
          </a>
        </div>
      </div>

      <footer className="border-t border-concrete/15">
        <div className={cn(shell, 'flex flex-col gap-4 py-8 text-sm text-fog md:flex-row md:items-center md:justify-between')}>
          <p>
            © {new Date().getFullYear()} Stoshka.kz · AUTO ALMATY — {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="underline-offset-4 transition-[color] duration-200 hover:text-concrete hover:underline"
            >
              {t.footer.privacy}
            </button>
            <a href="#top" className="inline-flex items-center gap-1.5 transition-[color] duration-200 hover:text-concrete">
              {t.footer.top}
              <ArrowUp className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </section>
  )
}

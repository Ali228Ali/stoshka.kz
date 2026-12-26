'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { company } from '@/lib/site-config'
import { btnGhostDark, btnPrimary, external, shell } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { BookingForm } from './booking-form'
import { Marquee } from './marquee'
import { MaskTitle, gsap, useGSAP } from './motion'
import { useSite } from './site-context'
import { WorkStatus } from './work-status'

export function Hero() {
  const { t } = useSite()
  const scope = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-hero-fade]', { y: 24, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.45 })
        gsap.from('[data-hero-bg]', { scale: 1.08, duration: 2.2, ease: 'power2.out' })
      })
    },
    { scope },
  )

  return (
    <section
      ref={scope}
      id="top"
      data-header="dark"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-graphite text-concrete"
    >
      <div data-hero-bg className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-bay.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] opacity-55 lg:opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/85 to-graphite/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/30 to-graphite/60" />
      </div>

      <div className={cn(shell, 'flex flex-1 flex-col pb-14 pt-24 lg:pb-12 lg:pt-28')}>
        <div className="flex min-h-[calc(100svh-9rem)] flex-col justify-end gap-8 lg:min-h-0 lg:flex-1 lg:justify-between">
          <div data-hero-fade className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-concrete/15 pb-4">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-fog">{t.hero.eyebrow}</p>
            <WorkStatus />
          </div>

          <div className="flex flex-col gap-8 lg:gap-12">
          <MaskTitle
            as="h1"
            id="hero-title"
            immediate
            lines={t.hero.title}
            className="text-[clamp(2.6rem,10.5vw,9.5rem)] font-semibold leading-[0.9] tracking-tighter"
          />

          <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-start">
            <div className="flex flex-col gap-7 lg:col-span-5">
              <p data-hero-fade className="max-w-md text-pretty text-base leading-relaxed text-fog md:text-lg">
                {t.hero.offer}
              </p>
              <div data-hero-fade className="flex flex-col gap-3 sm:flex-row">
                <a href="#booking" className={cn(btnPrimary, 'lg:hidden')}>
                  {t.hero.book}
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
                <a href={company.whatsapp} {...external} className={btnGhostDark}>
                  {t.hero.whatsapp}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a href={`tel:${company.phones.main.tel}`} className={cn(btnGhostDark, 'hidden lg:inline-flex')}>
                  {company.phones.main.display}
                </a>
              </div>
            </div>

            <div id="booking" data-hero-fade className="scroll-mt-20 lg:col-span-6 lg:col-start-7">
              <BookingForm />
            </div>
          </div>
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  )
}

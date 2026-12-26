'use client'

import { useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, Plus } from 'lucide-react'
import { buildEstimateMessage, estimate, formatPriceFrom, priceLabel } from '@/lib/booking'
import { categories, services, whatsappUrl, type CategoryId } from '@/lib/site-config'
import { btnGhostDark, btnPrimary, external, sectionTitle, shell } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { MaskTitle, gsap, useGSAP, useReveal } from './motion'
import { useSite } from './site-context'

export function Catalog() {
  const { t, lang, selected, toggleService, clearServices } = useSite()
  const [active, setActive] = useState<CategoryId>(categories[0].id)
  const sectionRef = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const isFirstRun = useRef(true)
  useReveal(sectionRef)

  useGSAP(
    () => {
      if (isFirstRun.current) {
        isFirstRun.current = false
        return
      }
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-service]',
          { y: 36, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out', stagger: 0.08 },
        )
      })
    },
    { scope: listRef, dependencies: [active] },
  )

  const activeServices = services.filter((s) => s.category === active)
  const { total, hasOnRequest } = estimate(selected)
  const panelId = 'catalog-panel'

  return (
    <section
      ref={sectionRef}
      id="services"
      data-header="light"
      aria-labelledby="catalog-title"
      className="relative bg-concrete text-graphite"
    >
      <div className={cn(shell, 'pt-20 md:pt-28')}>
        <div className="grid gap-6 border-b border-graphite/15 pb-10 md:pb-14 lg:grid-cols-12 lg:items-end">
          <MaskTitle id="catalog-title" lines={t.catalog.title} className={cn(sectionTitle, 'lg:col-span-7')} />
          <p data-reveal className="max-w-lg text-pretty leading-relaxed text-ink-muted lg:col-span-5">
            {t.catalog.lead}
          </p>
        </div>

        <div className="grid lg:grid-cols-12">
          <div
            role="group"
            aria-label={t.catalog.categoriesLabel}
            className="grid grid-cols-2 border-graphite/15 lg:col-span-4 lg:grid-cols-1 lg:border-r"
          >
            {categories.map((category, index) => {
              const isActive = category.id === active
              const count = services.filter((s) => s.category === category.id).length
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls={panelId}
                  onClick={() => setActive(category.id)}
                  className={cn(
                    'group flex min-h-20 items-center justify-between gap-3 border-b border-graphite/15 py-4 text-left transition-[background-color,color] duration-300 lg:min-h-0 lg:py-6 lg:pr-8',
                    index % 2 === 0 ? 'pr-3' : 'border-l pl-3 lg:border-l-0 lg:pl-0',
                    isActive ? 'text-graphite' : 'text-ink-muted hover:text-graphite',
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-2 shrink-0 transition-[background-color,transform] duration-300',
                        isActive ? 'scale-100 bg-signal' : 'scale-75 bg-graphite/25',
                      )}
                    />
                    <span className="text-pretty text-base font-semibold leading-tight tracking-tight md:text-xl lg:text-[1.7rem]">
                      {category.name[lang]}
                    </span>
                  </span>
                  <span className="hidden text-sm text-ink-muted sm:inline">{String(count).padStart(2, '0')}</span>
                </button>
              )
            })}
          </div>

          <div ref={listRef} id={panelId} aria-live="polite" className="lg:col-span-8 lg:pl-10">
            <ul>
              {activeServices.map((service) => {
                const added = selected.includes(service.id)
                return (
                  <li
                    key={service.id}
                    data-service
                    className="grid gap-5 border-b border-graphite/15 py-7 md:grid-cols-[1fr_auto] md:gap-10 md:py-9"
                  >
                    <div className="flex flex-col gap-5">
                      <div className="flex flex-col gap-2">
                        <h3 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
                          {service.name[lang]}
                        </h3>
                        <p className="max-w-xl leading-relaxed text-ink-muted">{service.description[lang]}</p>
                      </div>
                      <dl className="grid grid-cols-3 gap-4 border-t border-graphite/10 pt-4 text-sm">
                        <div className="flex flex-col gap-1">
                          <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                            {t.catalog.time}
                          </dt>
                          <dd className="font-medium">{service.duration[lang]}</dd>
                        </div>
                        <div className="flex flex-col gap-1">
                          <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                            {t.catalog.warranty}
                          </dt>
                          <dd className="font-medium">{service.warranty?.[lang] ?? t.catalog.warrantyTbd}</dd>
                        </div>
                        <div className="flex flex-col gap-1">
                          <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                            {t.catalog.price}
                          </dt>
                          <dd className="font-semibold">
                            {priceLabel(service, lang)}
                          </dd>
                        </div>
                      </dl>
                    </div>
                    <div className="flex md:items-start">
                      <button
                        type="button"
                        aria-pressed={added}
                        onClick={() => toggleService(service.id)}
                        className={cn(
                          'inline-flex min-h-12 w-full items-center justify-center gap-2 border px-5 text-[15px] font-semibold transition-[background-color,border-color,color] duration-200 md:w-auto',
                          added
                            ? 'border-graphite bg-graphite text-concrete'
                            : 'border-graphite/25 text-graphite hover:border-graphite',
                        )}
                      >
                        {added ? <Check className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
                        {added ? t.catalog.added : t.catalog.add}
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <p className="py-6 text-sm text-ink-muted">{t.catalog.disclaimer}</p>
      </div>

      <div className="sticky bottom-0 z-20 bg-graphite text-concrete">
        <div className={cn(shell, 'flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between md:gap-8')}>
          <div className="flex min-w-0 items-baseline justify-between gap-6 md:justify-start" aria-live="polite">
            <p className="flex items-baseline gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-fog">{t.catalog.estimate}</span>
              <span className="text-sm text-fog">{selected.length > 0 ? t.catalog.items(selected.length) : ''}</span>
            </p>
            {selected.length > 0 ? (
              <p className="text-xl font-semibold tracking-tight md:text-2xl">
                {total > 0 ? formatPriceFrom(total, lang) : t.catalog.onRequest}
                {hasOnRequest && total > 0 && <span className="text-sm font-medium text-fog"> + {t.catalog.onRequest.toLowerCase()}</span>}
              </p>
            ) : (
              <p className="hidden text-sm text-fog md:block">{t.catalog.empty}</p>
            )}
          </div>

          {selected.length > 0 && (
            <div className="grid grid-cols-2 gap-2 md:flex md:items-center md:gap-3">
              <button
                type="button"
                onClick={clearServices}
                className="hidden min-h-12 px-3 text-sm font-semibold text-fog transition-[color] duration-200 hover:text-concrete md:inline-flex md:items-center"
              >
                {t.catalog.clear}
              </button>
              <a href="#booking" className={cn(btnGhostDark, 'px-4')}>
                {t.catalog.toForm}
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <a href={whatsappUrl(buildEstimateMessage(selected, lang))} {...external} className={cn(btnPrimary, 'px-4')}>
                {t.catalog.send}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

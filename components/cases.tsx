'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { ArrowUpRight, Camera } from 'lucide-react'
import { cases, categories, company } from '@/lib/site-config'
import { external, sectionTitle, shell } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { MaskTitle, useReveal } from './motion'
import { useSite } from './site-context'

export function Cases() {
  const { t, lang } = useSite()
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section
      ref={ref}
      id="cases"
      data-header="light"
      aria-labelledby="cases-title"
      className="border-t border-graphite/15 bg-concrete text-graphite"
    >
      <div className={cn(shell, 'py-20 md:py-28')}>
        <div className="grid gap-6 border-b border-graphite/15 pb-10 md:pb-14 lg:grid-cols-12 lg:items-end">
          <MaskTitle id="cases-title" lines={t.cases.title} className={cn(sectionTitle, 'lg:col-span-7')} />
          <p data-reveal className="max-w-lg text-pretty leading-relaxed text-ink-muted lg:col-span-5">
            {t.cases.lead}
          </p>
        </div>

        <ul className="grid md:grid-cols-3">
          {cases.map((item, index) => {
            const category = categories.find((c) => c.id === item.category)
            const rows = [
              { label: t.cases.car, value: item.car },
              { label: t.cases.issue, value: item.issue?.[lang] ?? null },
              { label: t.cases.done, value: item.done?.[lang] ?? null },
              { label: t.cases.term, value: item.term?.[lang] ?? null },
            ]
            const isFilled = rows.every((row) => row.value)
            return (
              <li
                key={item.id}
                data-reveal
                className={cn(
                  'flex flex-col gap-6 border-b border-graphite/15 py-10 md:border-b-0 md:px-8',
                  index === 0 && 'md:pl-0',
                  index > 0 && 'md:border-l',
                  index === cases.length - 1 && 'md:pr-0',
                )}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-graphite/[0.06]">
                  {item.photo ? (
                    <Image
                      src={item.photo.src}
                      width={item.photo.width}
                      height={item.photo.height}
                      alt={item.photo.alt[lang]}
                      loading="lazy"
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="size-full object-cover"
                    />
                  ) : (
                    <div className="flex size-full flex-col items-center justify-center gap-3 text-ink-muted">
                      <Camera className="size-6" aria-hidden="true" />
                      <span className="text-sm font-medium">{t.cases.photo}</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="size-2 bg-signal" />
                  <h3 className="text-xl font-semibold tracking-tight">{category?.name[lang]}</h3>
                </div>
                <dl className="flex flex-col">
                  {rows.map((row) => (
                    <div key={row.label} className="grid grid-cols-[8.5rem_1fr] gap-4 border-t border-graphite/10 py-3 text-sm">
                      <dt className="font-semibold text-ink-muted">{row.label}</dt>
                      <dd className={row.value ? 'font-medium' : 'text-ink-muted'}>{row.value ?? '—'}</dd>
                    </div>
                  ))}
                </dl>
                {!isFilled && <p className="text-sm text-ink-muted">{t.cases.pending}</p>}
              </li>
            )
          })}
        </ul>

        <a
          href={company.instagram.url}
          {...external}
          data-reveal
          className="group mt-4 flex flex-col gap-4 border-t border-graphite/15 pt-8 md:mt-0 md:flex-row md:items-end md:justify-between"
        >
          <span className="flex flex-col gap-2">
            <span className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-muted">{t.cases.instagramTitle}</span>
            <span className="text-[clamp(2rem,5vw,4rem)] font-semibold leading-none tracking-tighter transition-[color] duration-200 group-hover:text-signal">
              {company.instagram.handle}
            </span>
          </span>
          <span className="flex items-center gap-6 text-sm text-ink-muted">
            <span>
              <strong className="text-lg font-semibold text-graphite">{company.instagram.followers}</strong> {t.cases.followers}
            </span>
            <span>
              <strong className="text-lg font-semibold text-graphite">{company.instagram.posts}</strong> {t.cases.posts}
            </span>
            <ArrowUpRight
              className="size-6 text-graphite transition-[transform] duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </a>
      </div>
    </section>
  )
}

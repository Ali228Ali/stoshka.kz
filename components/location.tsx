'use client'

import { useRef } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { company } from '@/lib/site-config'
import { btnGhostLight, external, sectionTitle, shell } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { MaskTitle, useReveal } from './motion'
import { useSite } from './site-context'

export function Location() {
  const { t } = useSite()
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section
      ref={ref}
      data-header="light"
      aria-labelledby="location-title"
      className="border-t border-graphite/15 bg-concrete text-graphite"
    >
      <div className={cn(shell, 'grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-x-12')}>
        <div className="flex flex-col gap-8 lg:col-span-5">
          <MaskTitle id="location-title" lines={t.location.title} className={sectionTitle} />
          <p data-reveal className="flex max-w-md gap-3 text-pretty leading-relaxed text-ink-muted">
            <MapPin className="mt-1 size-5 shrink-0 text-graphite" aria-hidden="true" />
            {t.location.route}
          </p>
          <a data-reveal href={company.twoGis} {...external} className={cn(btnGhostLight, 'w-full sm:w-fit')}>
            {t.location.open2gis}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <ul className="grid self-end sm:grid-cols-3 lg:col-span-7">
          {t.location.facts.map((fact, index) => (
            <li
              key={fact.value}
              data-reveal
              className={cn(
                'flex flex-col gap-3 border-t border-graphite/15 py-6 sm:py-8',
                index > 0 && 'sm:border-l sm:pl-6',
                index < 2 && 'sm:pr-6',
              )}
            >
              <span className="text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-none tracking-tighter">{fact.value}</span>
              <span className="text-pretty text-sm leading-relaxed text-ink-muted">{fact.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

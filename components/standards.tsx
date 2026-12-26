'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { workPhoto } from '@/lib/site-config'
import { sectionTitle, shell } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { MaskTitle, useReveal } from './motion'
import { useSite } from './site-context'

export function Standards() {
  const { t, lang } = useSite()
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section
      ref={ref}
      id="standards"
      data-header="light"
      aria-labelledby="standards-title"
      className="bg-concrete text-graphite"
    >
      <div className={cn(shell, 'py-20 md:py-28')}>
        <div className="grid gap-6 border-b border-graphite/15 pb-10 md:pb-14 lg:grid-cols-12 lg:items-end">
          <MaskTitle id="standards-title" lines={t.standards.title} className={cn(sectionTitle, 'lg:col-span-7')} />
          <p data-reveal className="max-w-lg text-pretty leading-relaxed text-ink-muted lg:col-span-5">
            {t.standards.lead}
          </p>
        </div>

        <ol className="grid md:grid-cols-3">
          {t.standards.items.map((item, index) => (
            <li
              key={item.title}
              data-reveal
              className={cn(
                'flex flex-col gap-6 border-b border-graphite/15 py-10 md:border-b-0 md:px-8 md:py-14',
                index === 0 && 'md:pl-0',
                index > 0 && 'md:border-l',
              )}
            >
              <span className="text-[clamp(3.5rem,7vw,6.5rem)] font-semibold leading-none tracking-tighter">
                {String(index + 1).padStart(2, '0')}
                <span className="text-signal">.</span>
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="text-balance text-2xl font-semibold tracking-tight">{item.title}</h3>
                <p className="max-w-sm leading-relaxed text-ink-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <figure data-reveal className="mt-4 border-t border-graphite/15 pt-4 md:mt-0">
          <div className="relative aspect-[4/3] overflow-hidden bg-graphite/5 md:aspect-[21/9]">
            <Image
              src={workPhoto.src}
              width={workPhoto.width}
              height={workPhoto.height}
              alt={workPhoto.alt[lang]}
              loading="lazy"
              sizes="(min-width: 1760px) 1632px, 100vw"
              className="size-full object-cover"
            />
          </div>
          <figcaption className="flex flex-wrap justify-between gap-2 pt-3 text-sm text-ink-muted">
            <span>{t.standards.photoCaption}</span>
            {workPhoto.isIllustration && <span>{t.standards.illustration}</span>}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

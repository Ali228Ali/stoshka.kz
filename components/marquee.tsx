'use client'

import { Fragment } from 'react'
import { categories, marqueeBrands } from '@/lib/site-config'
import { useSite } from './site-context'

export function Marquee() {
  const { lang } = useSite()
  const items = marqueeBrands.flatMap((brand, index) => {
    const category = categories[index % categories.length]
    return index % 2 === 1 ? [brand, category.name[lang]] : [brand]
  })

  const row = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item, index) => (
        <Fragment key={`${item}-${index}`}>
          <span className="whitespace-nowrap text-lg font-semibold tracking-tight md:text-xl">{item}</span>
          <span className="size-1.5 shrink-0 bg-signal" />
        </Fragment>
      ))}
    </div>
  )

  return (
    <div aria-hidden="true" className="relative overflow-hidden border-t border-concrete/15 py-4 text-concrete">
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  )
}

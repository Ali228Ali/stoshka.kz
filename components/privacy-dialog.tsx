'use client'

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { btnPrimary } from '@/lib/ui'
import { useSite } from './site-context'

export function PrivacyDialog() {
  const { t, privacyOpen, setPrivacyOpen } = useSite()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (privacyOpen && !dialog.open) dialog.showModal()
    if (!privacyOpen && dialog.open) dialog.close()
  }, [privacyOpen])

  return (
    <dialog
      ref={ref}
      aria-labelledby="privacy-title"
      onClose={() => setPrivacyOpen(false)}
      onClick={(event) => event.target === ref.current && setPrivacyOpen(false)}
      className="m-auto max-h-[85dvh] w-[calc(100%-2.5rem)] max-w-2xl bg-concrete p-0 text-graphite backdrop:bg-graphite/70 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col gap-6 p-6 md:p-10">
        <div className="flex items-start justify-between gap-6 border-b border-graphite/15 pb-5">
          <h2 id="privacy-title" className="text-balance text-3xl font-semibold tracking-tighter md:text-4xl">
            {t.privacy.title}
          </h2>
          <button
            type="button"
            onClick={() => setPrivacyOpen(false)}
            className="-mr-2 -mt-1 flex size-11 shrink-0 items-center justify-center"
            aria-label={t.nav.close}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex flex-col gap-4 leading-relaxed text-ink-muted">
          {t.privacy.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <button type="button" onClick={() => setPrivacyOpen(false)} className={`${btnPrimary} w-full sm:w-fit`}>
          {t.privacy.close}
        </button>
      </div>
    </dialog>
  )
}

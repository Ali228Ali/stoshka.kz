'use client'

import { useId, useState, type FormEvent } from 'react'
import { ArrowUpRight, ChevronDown, LoaderCircle, X } from 'lucide-react'
import { bookingWhatsappUrl, estimate, formatPriceFrom, normalizePhone, submitBooking, type BookingPayload } from '@/lib/booking'
import { categories, serviceById, services } from '@/lib/site-config'
import { btnPrimary, external } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { Magnetic } from './motion'
import { useSite } from './site-context'

type Errors = Partial<Record<'name' | 'phone' | 'car' | 'services' | 'consent', string>>
type Status = 'idle' | 'loading' | 'success' | 'error'

const field =
  'w-full border-0 border-b border-concrete/25 bg-transparent px-0 py-3 text-base text-concrete placeholder:text-fog/80 transition-[border-color] duration-200 focus:border-signal focus:outline-none focus:ring-0'
const label = 'text-xs font-semibold uppercase tracking-[0.12em] text-fog'

export function BookingForm() {
  const { t, lang, selected, addService, removeService } = useSite()
  const uid = useId()
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [lastUrl, setLastUrl] = useState<string | null>(null)
  const total = estimate(selected).total

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'loading') return
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const phone = normalizePhone(String(form.get('phone') ?? ''))
    const car = String(form.get('car') ?? '').trim()
    const comment = String(form.get('comment') ?? '').trim()

    const next: Errors = {}
    if (name.length < 2 || name.length > 60) next.name = t.booking.errors.name
    if (!phone) next.phone = t.booking.errors.phone
    if (car.length < 2 || car.length > 80) next.car = t.booking.errors.car
    if (selected.length === 0) next.services = t.booking.errors.services
    if (form.get('consent') !== 'on') next.consent = t.booking.errors.consent
    setErrors(next)
    if (Object.keys(next).length > 0 || !phone) {
      const firstKey = Object.keys(next)[0]
      document.getElementById(`${uid}-${firstKey}`)?.focus()
      return
    }

    const payload: BookingPayload = { name, phone, car, serviceIds: selected, comment: comment.slice(0, 500) || undefined, lang }
    const url = bookingWhatsappUrl(payload)
    setLastUrl(url)
    // Opened synchronously inside the submit gesture so popup blockers allow it.
    window.open(url, '_blank', 'noopener,noreferrer')

    setStatus('loading')
    try {
      await submitBooking(payload)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const describedBy = (key: keyof Errors) => (errors[key] ? `${uid}-${key}-error` : undefined)

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby={`${uid}-title`} className="flex flex-col gap-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-concrete/25 pt-5">
        <h2 id={`${uid}-title`} className="text-2xl font-semibold tracking-tight text-concrete">
          {t.booking.title}
        </h2>
        <p className="text-sm text-fog">{t.booking.note}</p>
      </div>

      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        <div className="flex flex-col">
          <label htmlFor={`${uid}-name`} className={label}>
            {t.booking.name}
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            autoComplete="name"
            maxLength={60}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name')}
            className={field}
          />
          {errors.name && <FieldError id={`${uid}-name-error`}>{errors.name}</FieldError>}
        </div>
        <div className="flex flex-col">
          <label htmlFor={`${uid}-phone`} className={label}>
            {t.booking.phone}
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 7__ ___ __ __"
            maxLength={20}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy('phone')}
            className={field}
          />
          {errors.phone && <FieldError id={`${uid}-phone-error`}>{errors.phone}</FieldError>}
        </div>
        <div className="flex flex-col">
          <label htmlFor={`${uid}-car`} className={label}>
            {t.booking.car}
          </label>
          <input
            id={`${uid}-car`}
            name="car"
            maxLength={80}
            placeholder={t.booking.carPlaceholder}
            aria-invalid={Boolean(errors.car)}
            aria-describedby={describedBy('car')}
            className={field}
          />
          {errors.car && <FieldError id={`${uid}-car-error`}>{errors.car}</FieldError>}
        </div>
        <div className="flex flex-col">
          <label htmlFor={`${uid}-services`} className={label}>
            {t.booking.services}
          </label>
          <div className="relative">
            <select
              id={`${uid}-services`}
              value=""
              onChange={(event) => event.target.value && addService(event.target.value)}
              aria-invalid={Boolean(errors.services)}
              aria-describedby={describedBy('services')}
              className={cn(field, 'cursor-pointer appearance-none pr-8 [&>*]:bg-graphite')}
            >
              <option value="">{t.booking.addService}</option>
              {categories.map((category) => (
                <optgroup key={category.id} label={category.name[lang]}>
                  {services
                    .filter((s) => s.category === category.id && !selected.includes(s.id))
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name[lang]}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-fog"
              aria-hidden="true"
            />
          </div>
          {errors.services && <FieldError id={`${uid}-services-error`}>{errors.services}</FieldError>}
        </div>
      </div>

      {selected.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label={t.booking.services}>
          {selected.map((id) => {
            const service = serviceById.get(id)
            if (!service) return null
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => removeService(id)}
                  className="group inline-flex items-center gap-2 border border-concrete/25 py-1.5 pl-3 pr-2 text-sm text-concrete transition-[border-color] duration-200 hover:border-signal"
                >
                  {service.name[lang]}
                  <X className="size-3.5 text-fog group-hover:text-signal" aria-hidden="true" />
                  <span className="sr-only">{t.booking.remove}</span>
                </button>
              </li>
            )
          })}
          {total > 0 && (
            <li className="flex items-center px-1 text-sm font-semibold text-concrete">
              {t.catalog.total}: {formatPriceFrom(total, lang)}
            </li>
          )}
        </ul>
      )}

      <div className="flex flex-col">
        <label htmlFor={`${uid}-comment`} className={label}>
          {t.booking.comment} <span className="normal-case tracking-normal">({t.booking.optional})</span>
        </label>
        <input
          id={`${uid}-comment`}
          name="comment"
          maxLength={500}
          placeholder={t.booking.commentPlaceholder}
          className={field}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-fog">
          <input
            id={`${uid}-consent`}
            type="checkbox"
            name="consent"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy('consent')}
            className="mt-1 size-4 shrink-0 cursor-pointer accent-signal"
          />
          <span>
            {t.booking.consentBefore}
            <PrivacyLink>{t.booking.consentLink}</PrivacyLink>
          </span>
        </label>
        {errors.consent && <FieldError id={`${uid}-consent-error`}>{errors.consent}</FieldError>}
      </div>

      <Magnetic className="w-full sm:w-fit">
        <button type="submit" disabled={status === 'loading'} className={cn(btnPrimary, 'w-full sm:w-auto sm:px-10')}>
          {status === 'loading' ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              {t.booking.sending}
            </>
          ) : (
            <>
              {t.booking.submit}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </>
          )}
        </button>
      </Magnetic>

      <div aria-live="polite" className="min-h-0 text-sm leading-relaxed">
        {(status === 'success' || status === 'error') && (
          <p className={status === 'success' ? 'text-concrete' : 'text-fog'}>
            {status === 'success' ? t.booking.success : t.booking.error}{' '}
            {lastUrl && (
              <a href={lastUrl} {...external} className="font-semibold text-concrete underline underline-offset-4">
                {t.booking.openAgain}
              </a>
            )}
          </p>
        )}
      </div>
    </form>
  )
}

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="mt-2 text-sm font-medium text-[#FF7A4D]">
      {children}
    </p>
  )
}

function PrivacyLink({ children }: { children: string }) {
  const { setPrivacyOpen } = useSite()
  return (
    <button
      type="button"
      onClick={() => setPrivacyOpen(true)}
      className="text-concrete underline underline-offset-4 transition-[color] duration-200 hover:text-signal"
    >
      {children}
    </button>
  )
}

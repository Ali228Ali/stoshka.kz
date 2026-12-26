import { dictionaries } from './i18n'
import { pricing, serviceById, whatsappUrl, type Lang, type Service } from './site-config'

export type BookingPayload = {
  name: string
  phone: string
  car: string
  serviceIds: string[]
  comment?: string
  lang: Lang
}

const priceFormatter = new Intl.NumberFormat('ru-RU')

export function formatTenge(value: number) {
  return `${priceFormatter.format(value)}\u00A0₸`
}

export function formatPriceFrom(value: number, lang: Lang) {
  return lang === 'ru' ? `от ${formatTenge(value)}` : `${formatTenge(value)} бастап`
}

export function priceLabel(service: Service, lang: Lang) {
  if (!pricing.showPrices || service.priceFrom === null) return dictionaries[lang].catalog.onRequest
  return formatPriceFrom(service.priceFrom, lang)
}

export function estimate(serviceIds: string[]) {
  let total = 0
  let hasOnRequest = false
  for (const id of serviceIds) {
    const service = serviceById.get(id)
    if (!service) continue
    if (!pricing.showPrices || service.priceFrom === null) hasOnRequest = true
    else total += service.priceFrom
  }
  return { total, hasOnRequest }
}

function serviceLines(serviceIds: string[], lang: Lang) {
  return serviceIds
    .map((id) => serviceById.get(id))
    .filter((s) => s !== undefined)
    .map((s) => `• ${s.name[lang]} — ${priceLabel(s, lang)}`)
}

function totalLine(serviceIds: string[], lang: Lang) {
  const { total } = estimate(serviceIds)
  return total > 0 ? `${dictionaries[lang].message.total}: ${formatPriceFrom(total, lang)}` : null
}

export function buildEstimateMessage(serviceIds: string[], lang: Lang) {
  const t = dictionaries[lang].message
  return [t.estimateGreeting, ...serviceLines(serviceIds, lang), totalLine(serviceIds, lang)]
    .filter(Boolean)
    .join('\n')
}

export function buildBookingMessage(payload: BookingPayload) {
  const t = dictionaries[payload.lang].message
  const lines = [
    t.greeting,
    '',
    `${t.name}: ${payload.name}`,
    `${t.phone}: ${payload.phone}`,
    `${t.car}: ${payload.car}`,
    '',
    `${t.services}:`,
    ...serviceLines(payload.serviceIds, payload.lang),
    totalLine(payload.serviceIds, payload.lang),
  ]
  if (payload.comment) lines.push('', `${t.comment}: ${payload.comment}`)
  return lines.filter((line) => line !== null).join('\n')
}

export function bookingWhatsappUrl(payload: BookingPayload) {
  return whatsappUrl(buildBookingMessage(payload))
}

export function normalizePhone(raw: string) {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) return `+7${digits.slice(1)}`
  if (digits.length === 10 && digits.startsWith('7')) return `+7${digits}`
  return null
}

export class BookingError extends Error {}

export async function submitBooking(payload: BookingPayload): Promise<{ id: string }> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8000)
  try {
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    const data = (await response.json().catch(() => null)) as { id?: string; error?: string } | null
    if (!response.ok || !data?.id) throw new BookingError(data?.error ?? `Request failed: ${response.status}`)
    return { id: data.id }
  } catch (error) {
    if (error instanceof BookingError) throw error
    throw new BookingError(error instanceof Error ? error.message : 'Network error')
  } finally {
    clearTimeout(timeout)
  }
}

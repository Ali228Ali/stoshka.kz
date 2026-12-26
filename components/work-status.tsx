'use client'

import { useEffect, useState } from 'react'
import { company } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { useSite } from './site-context'

type WorkState = 'open' | 'closed' | 'weekend'

function computeStatus(now: Date): { state: WorkState; time: string } {
  // Fixed offset instead of an IANA zone: Almaty moved to UTC+5 in 2024 and older tz data still reports UTC+6.
  const local = new Date(now.getTime() + company.hours.utcOffset * 3_600_000)
  const day = local.getUTCDay()
  const hours = local.getUTCHours()
  const time = `${String(hours).padStart(2, '0')}:${String(local.getUTCMinutes()).padStart(2, '0')}`
  const weekdays: readonly number[] = company.hours.weekdays
  if (!weekdays.includes(day)) return { state: 'weekend', time }
  const open = hours >= company.hours.open && hours < company.hours.close
  return { state: open ? 'open' : 'closed', time }
}

export function useWorkStatus() {
  const [status, setStatus] = useState<ReturnType<typeof computeStatus> | null>(null)
  useEffect(() => {
    const tick = () => setStatus(computeStatus(new Date()))
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [])
  return status
}

export function WorkStatus({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const { t } = useSite()
  const status = useWorkStatus()
  const label = status ? t.status[status.state] : '\u00A0'
  const isOpen = status?.state === 'open'

  return (
    <p
      className={cn(
        'flex items-center gap-2 text-sm font-medium',
        tone === 'dark' ? 'text-concrete' : 'text-graphite',
        className,
      )}
    >
      <span className="relative flex size-2" aria-hidden="true">
        {isOpen && <span className="absolute inset-0 rounded-full bg-signal motion-safe:animate-ping" />}
        <span className={cn('relative size-2 rounded-full', isOpen ? 'bg-signal' : 'bg-steel')} />
      </span>
      <span>{label}</span>
      {status && (
        <span className={cn('whitespace-nowrap', tone === 'dark' ? 'text-fog' : 'text-ink-muted')}>
          · {t.status.city} {status.time}
        </span>
      )}
    </p>
  )
}

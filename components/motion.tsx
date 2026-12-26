'use client'

import { useRef, type ElementType, type ReactNode, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { cn } from '@/lib/utils'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, useGSAP }

const MOTION_OK = '(prefers-reduced-motion: no-preference)'

type MaskTitleProps = {
  lines: readonly string[]
  as?: ElementType
  id?: string
  className?: string
  immediate?: boolean
}

export function MaskTitle({ lines, as: Tag = 'h2', id, className, immediate = false }: MaskTitleProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from('[data-line]', {
          yPercent: 115,
          duration: 1.15,
          ease: 'expo.out',
          stagger: 0.09,
          delay: immediate ? 0.1 : 0,
          scrollTrigger: immediate ? undefined : { trigger: ref.current, start: 'top 88%', once: true },
        })
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, index) => (
        <span key={index} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <span data-line className="block">
            {line}
          </span>
        </span>
      ))}
    </Tag>
  )
}

export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-reveal]')
        if (!items.length) return
        gsap.set(items, { y: 32, autoAlpha: 0 })
        ScrollTrigger.batch(items, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
        })
      })
    },
    { scope },
  )
}

export function Magnetic({
  children,
  strength = 0.28,
  className,
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add(`(pointer: fine) and ${MOTION_OK}`, () => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })
        const onMove = (event: PointerEvent) => {
          const rect = el.getBoundingClientRect()
          xTo((event.clientX - (rect.left + rect.width / 2)) * strength)
          yTo((event.clientY - (rect.top + rect.height / 2)) * strength)
        }
        const onLeave = () => {
          xTo(0)
          yTo(0)
        }
        el.addEventListener('pointermove', onMove)
        el.addEventListener('pointerleave', onLeave)
        return () => {
          el.removeEventListener('pointermove', onMove)
          el.removeEventListener('pointerleave', onLeave)
        }
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={cn('will-change-transform', className)}>
      {children}
    </div>
  )
}

import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter_Tight } from 'next/font/google'
import { company } from '@/lib/site-config'
import './globals.css'

const interTight = Inter_Tight({
  subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const title = 'Stoshka.kz — автосервис в Алматы, Уалиханова 33/2'
const description =
  'Компьютерная диагностика, ремонт ДВС, ходовой, топливной системы, автоэлектрик, шиномонтаж, замена АКП и ТО. Фото- и видеоотчёт в WhatsApp. Пн–Пт 09:00–17:00.'

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: title, template: '%s · Stoshka.kz' },
  description,
  applicationName: 'Stoshka.kz',
  keywords: ['автосервис Алматы', 'СТО Алматы', 'компьютерная диагностика', 'ремонт ходовой', 'автоэлектрик', 'Уалиханова 33/2'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Stoshka.kz · AUTO ALMATY',
    title,
    description,
    locale: 'ru_RU',
    alternateLocale: ['kk_KZ'],
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Stoshka.kz — автосервис в Алматы' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.jpg'] },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#0F1115',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${interTight.variable} bg-background`} suppressHydrationWarning>
      <body className="bg-background font-sans text-foreground antialiased" suppressHydrationWarning>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

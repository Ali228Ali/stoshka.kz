import { Catalog } from '@/components/catalog'
import { Cases } from '@/components/cases'
import { Contacts } from '@/components/contacts'
import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Location } from '@/components/location'
import { PrivacyDialog } from '@/components/privacy-dialog'
import { SiteProvider } from '@/components/site-context'
import { Standards } from '@/components/standards'
import { company, hoursLabel, services } from '@/lib/site-config'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: 'Stoshka.kz · AUTO ALMATY',
  url: company.url,
  image: `${company.url}/og.jpg`,
  telephone: company.phones.main.tel,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ул. Уалиханова, 33/2',
    addressLocality: 'Алматы',
    addressCountry: 'KZ',
  },
  contactPoint: [
    { '@type': 'ContactPoint', telephone: company.phones.main.tel, contactType: 'customer service', availableLanguage: ['ru', 'kk'] },
    { '@type': 'ContactPoint', telephone: company.phones.reserve.tel, contactType: 'customer service', availableLanguage: ['ru', 'kk'] },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: `${String(company.hours.open).padStart(2, '0')}:00`,
      closes: `${company.hours.close}:00`,
    },
  ],
  openingHours: `Mo-Fr ${hoursLabel.replace('–', '-')}`,
  sameAs: [company.instagram.url, company.twoGis],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Услуги автосервиса',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name.ru } })),
  },
}

export default function Page() {
  return (
    <SiteProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Header />
      <main>
        <Hero />
        <Catalog />
        <Standards />
        <Cases />
        <Location />
        <Contacts />
      </main>
      <PrivacyDialog />
    </SiteProvider>
  )
}

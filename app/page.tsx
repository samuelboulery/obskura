import type { Metadata } from 'next'
import LandingV2 from '@/components/landing-v2/LandingV2'
import { landingV2Fr as t } from '@/lib/i18n/landing-v2-fr'
import '@/components/landing/landing.css'
import '@/components/landing-v2/v2.css'

export const metadata: Metadata = {
  title: { absolute: t.meta.title },
  description: t.meta.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Obskura',
    url: '/',
    title: t.meta.title,
    description: t.meta.description,
  },
  twitter: { card: 'summary_large_image', title: t.meta.title, description: t.meta.description },
}

const SITE = 'https://obskura.netlify.app'

/** Données structurées : une application web gratuite et open source, pas un produit vendu. */
const JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Obskura',
  url: SITE,
  description: t.meta.description,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Web',
  inLanguage: 'fr',
  isAccessibleForFree: true,
  license: 'https://opensource.org/license/mit',
  codeRepository: 'https://github.com/samuelboulery/obskura',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  author: { '@type': 'Person', name: 'Samuel Boulery' },
}).replace(/</g, '\\u003c')

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <LandingV2 />
    </>
  )
}

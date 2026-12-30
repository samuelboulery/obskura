import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import Proofs from '@/components/epreuves/Proofs'
import { proofsFr as t } from '@/lib/i18n/proofs-fr'
import { wallCases } from '@/lib/landing/v2'

const serif = localFont({ src: './epreuves/instrument-serif.ttf', variable: '--proof-serif', display: 'swap' })

export const viewport: Viewport = { themeColor: '#f0efec', colorScheme: 'light' }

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
  const cases = wallCases().map(({ slug, prompt, rows, payloads }) => ({ slug, prompt, rows, payloads }))
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <div className={serif.variable}><Proofs cases={cases} /></div>
    </>
  )
}

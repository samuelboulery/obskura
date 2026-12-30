import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import Proofs from '@/components/epreuves/Proofs'
import { proofsFr as t } from '@/lib/i18n/proofs-fr'
import { wallCases } from '@/lib/landing/v2'

const serif = localFont({ src: './instrument-serif.ttf', variable: '--proof-serif', display: 'swap' })

// Page de revue uniquement, comme /v2. L’accueil public reste inchangé.
export const metadata: Metadata = {
  title: { absolute: t.meta.title }, description: t.meta.description,
  robots: { index: false, follow: false },
  openGraph: { ...t.meta, siteName: 'Obskura', locale: 'fr_FR', type: 'website', url: '/epreuves' },
}

export const viewport: Viewport = { themeColor: '#f0efec', colorScheme: 'light' }

export default function ProofsPage() {
  const cases = wallCases().map(({ slug, prompt, rows, payloads }) => ({ slug, prompt, rows, payloads }))
  return <div className={serif.variable}><Proofs cases={cases} /></div>
}

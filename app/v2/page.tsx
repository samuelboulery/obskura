import type { Metadata } from 'next'
import LandingV2 from '@/components/landing-v2/LandingV2'
import { landingV2Fr as t } from '@/lib/i18n/landing-v2-fr'
import '@/components/landing/landing.css'
import '@/components/landing-v2/v2.css'

// Proposition en revue : pas d'indexation tant qu'elle ne remplace pas `/`.
export const metadata: Metadata = {
  title: { absolute: t.meta.title },
  description: t.meta.description,
  robots: { index: false },
}

export default function Proposal() {
  return <LandingV2 />
}

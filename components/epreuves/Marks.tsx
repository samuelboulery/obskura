import Mark from '@/components/atelier/Mark'
import { proofsFr as t } from '@/lib/i18n/proofs-fr'
import styles from './proofs.module.css'

export function Brand() {
  return (
    <a className={styles.brand} href="#haut" aria-label={t.nav.home}>
      <Mark size={32} />
      Obskura
    </a>
  )
}

export function Arrow({ angle = 0 }: { angle?: number }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style={{ rotate: angle + 'deg' }}>
      <path d="M1 12h21m-9-9 9 9-9 9" />
    </svg>
  )
}

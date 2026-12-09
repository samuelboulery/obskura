import { KEY_LINKS, landingV2Fr as t } from '@/lib/i18n/landing-v2-fr'

/** Où obtenir une clé : l'objection principale, levée là où se décide le clic. */
export default function KeyLinks() {
  return (
    <p className="meta key-links">
      {t.keys.ask}{' '}
      <a className="link" href={KEY_LINKS.google} rel="noreferrer">
        {t.keys.google}
      </a>{' '}
      ·{' '}
      <a className="link" href={KEY_LINKS.openai} rel="noreferrer">
        {t.keys.openai}
      </a>
    </p>
  )
}

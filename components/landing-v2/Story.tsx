'use client'

import Image from 'next/image'
import { useState, type CSSProperties, type ReactNode } from 'react'
import { MODELS } from '@/lib/adapters/capabilities'
import { DEFAULT_PRICING, formatEur } from '@/lib/atelier/cost'
import { landingV2Fr as t } from '@/lib/i18n/landing-v2-fr'
import { ALL_MODELS, IMAGE_H, IMAGE_W, imageSrc, SCENE_MODEL } from '@/lib/landing/content'
import type { WallCase } from '@/lib/landing/v2'
import Compare from './Compare'
import RequestSection from './RequestSection'

interface StoryProps {
  cases: WallCase[]
  repo: string
  /** Sections sans état, rendues côté serveur : entre la comparaison et la requête, puis après. */
  children: ReactNode
  after: ReactNode
}

const two = (n: number) => String(n).padStart(2, '0')

/** Le prompt choisi dans le hero suit dans la comparaison et dans la requête. */
export default function Story({ cases, repo, children, after }: StoryProps) {
  const [index, setIndex] = useState(0)
  const current = cases[index]

  return (
    <>
      <a className="skip" href="#contenu">
        {t.skip}
      </a>
      <header className="bar">
        <a className="wordmark" href="#contenu">
          Obskura
        </a>
        <nav aria-label={t.bar.nav}>
          <a className="txt" href={repo}>
            {t.bar.source}
          </a>
          {/* Chargement complet : le script de préférences pose le thème avant la première peinture. */}
          <a className="btn-line" href="/app">
            {t.bar.open}
          </a>
        </nav>
      </header>
      <main id="contenu">
        <section className="v2-hero" aria-labelledby="hero-t">
          <div className="grid">
            <div className="v2-hero-title">
              <p className="lbl">{t.hero.eyebrow}</p>
              <h1 id="hero-t">
                <span>{t.hero.titleA}</span> <span>{t.hero.titleB}</span>
              </h1>
            </div>
            <div className="v2-hero-pitch">
              <p className="lead">{t.hero.lead}</p>
              <div className="acts">
                <a className="btn-ink big" href="/app">
                  {t.hero.open}
                </a>
                <a className="btn-line big" href={repo}>
                  {t.hero.source}
                </a>
              </div>
              <p className="meta">{t.hero.reassure}</p>
            </div>

            <div className="composer">
              <div className="composer-line">
                <span className="lbl">{t.hero.promptLabel}</span>
                <p className="prompt" aria-live="polite" key={current.slug}>
                  {current.prompt}
                </p>
                <span className="sent meta">{t.hero.sent}</span>
              </div>
              <fieldset className="prompts">
                <legend className="sr">{t.hero.choose}</legend>
                {cases.map((c, i) => (
                  <label key={c.slug} className="pick">
                    <input type="radio" name="prompt" checked={i === index} onChange={() => setIndex(i)} />
                    <Image src={imageSrc(c.slug, SCENE_MODEL)} width={96} height={54} alt="" />
                    <span className="mono" aria-hidden="true">
                      {two(i + 1)}
                    </span>
                    <span className="sr">{c.prompt}</span>
                  </label>
                ))}
              </fieldset>
            </div>

            <ul className="wall" aria-label={t.hero.wall} key={current.slug}>
              {ALL_MODELS.map((id, i) => (
                <li key={id} style={{ '--i': i } as CSSProperties}>
                  <figure>
                    <div className="shot">
                      <Image
                        src={imageSrc(current.slug, id)}
                        width={IMAGE_W}
                        height={IMAGE_H}
                        sizes="(max-width: 900px) 50vw, 25vw"
                        priority={index === 0 && i < 4}
                        alt={`${t.hero.by} ${MODELS[id].name}`}
                      />
                    </div>
                    <figcaption className="meta">
                      <span className="n">{two(i + 1)}</span>
                      <span className="nm">{MODELS[id].name}</span>
                      <span className="pr">
                        {formatEur(DEFAULT_PRICING[id])}
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            <p className="proof meta">{t.hero.proof}</p>
          </div>
        </section>

        <Compare current={current} />
        {children}
        <RequestSection current={current} />
        {after}
      </main>
    </>
  )
}

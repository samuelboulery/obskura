'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { MODELS } from '@/lib/adapters/capabilities'
import { DEFAULT_PRICING, formatEur } from '@/lib/atelier/cost'
import { landingV2Fr as t } from '@/lib/i18n/landing-v2-fr'
import { ALL_MODELS, COMPARE_MODEL, IMAGE_H, IMAGE_W, imageSrc, SCENE_MODEL } from '@/lib/landing/content'
import type { WallCase } from '@/lib/landing/v2'
import { createWallGl, type Rgb, type WallGl } from '@/lib/landing/wall-gl'
import type { AdapterId } from '@/lib/types'
import Compare from './Compare'
import KeyLinks from './KeyLinks'
import RequestSection from './RequestSection'

export type Pair = readonly [AdapterId, AdapterId]

interface StoryProps {
  cases: WallCase[]
  repo: string
  /** Sections sans état, rendues côté serveur : entre la comparaison et la requête, puis après. */
  children: ReactNode
  after: ReactNode
}

const two = (n: number) => String(n).padStart(2, '0')
const PITCH = [
  ...t.pitch.lead.split(' ').map((text) => ({ text, strong: true })),
  ...t.pitch.rest.split(' ').map((text) => ({ text, strong: false })),
]

/** `rgb(237, 235, 229)` calculé par le navigateur, en composantes de 0 à 1. */
function cssRgb(value: string): Rgb {
  const [r = 0, g = 0, b = 0] = (value.match(/[\d.]+/g) ?? []).map(Number)
  return [r / 255, g / 255, b / 255]
}

const TOTAL = formatEur(ALL_MODELS.reduce((sum, id) => sum + DEFAULT_PRICING[id], 0))

interface TileProps {
  src: string
  alt: string
  /** `false` au premier rendu : l'image est là sans JS, le dévoilement est en CSS. */
  wait: boolean
  preload: boolean
  /** L'image est chargée : le moteur WebGL, s'il tourne, en fait sa texture. */
  onReady: (img: HTMLImageElement) => void
}

/** Après un changement de prompt, l'image ne se dévoile qu'une fois chargée : jamais de hachures qui sautent. */
function Tile({ src, alt, wait, preload, onReady }: TileProps) {
  const [ready, setReady] = useState(!wait)
  return (
    <span className="shot" data-ready={ready}>
      <Image
        src={src}
        width={IMAGE_W}
        height={IMAGE_H}
        sizes="(max-width: 900px) 50vw, 25vw"
        preload={preload}
        // Une image masquée par `clip-path` et paresseuse ne se charge jamais : le mur est au premier écran, on charge.
        loading={preload ? undefined : 'eager'}
        alt={alt}
        onLoad={(e) => {
          setReady(true)
          onReady(e.currentTarget)
        }}
        ref={(img) => {
          // Image déjà en cache : `onLoad` ne viendra pas.
          if (img?.complete && img.naturalWidth) {
            setReady(true)
            onReady(img)
          }
        }}
      />
    </span>
  )
}

/** Le prompt et la paire choisis dans le hero suivent dans la comparaison et dans la requête. */
export default function Story({ cases, repo, children, after }: StoryProps) {
  const [index, setIndex] = useState(0)
  const [changed, setChanged] = useState(false)
  const [pair, setPair] = useState<Pair>([SCENE_MODEL, COMPARE_MODEL])
  const current = cases[index]
  const wallRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const glRef = useRef<WallGl | null>(null)
  const [gl, setGl] = useState(false)

  // Le mur en WebGL : absent en mouvement réduit ou sans WebGL2, la page garde alors son dévoilement en CSS.
  useEffect(() => {
    const wall = wallRef.current
    const canvas = canvasRef.current
    if (!wall || !canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let engine: WallGl | null = null
    let cancelled = false
    const style = getComputedStyle(wall)
    const fontFamily = style.getPropertyValue('--font-mono') || 'monospace'
    // La rampe se dessine en JetBrains Mono : on attend la fonte avant de bâtir l'atlas.
    document.fonts
      .load(`800 48px ${fontFamily}`)
      .catch(() => [])
      .then(() => {
        if (cancelled) return
        try {
          engine = createWallGl(canvas, () => [...wall.querySelectorAll<HTMLElement>('.shot')], {
            ink: cssRgb(style.color),
            bg: cssRgb(style.backgroundColor),
            fontFamily,
          })
        } catch (error) {
          console.error('[landing] mur WebGL indisponible, repli sur le dévoilement CSS', error)
        }
        if (!engine) return
        glRef.current = engine
        setGl(true)
        wall.querySelectorAll<HTMLImageElement>('.shot img').forEach((img, i) => {
          if (img.complete && img.naturalWidth) engine?.setImage(i, img)
        })
      })
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const box = wall.getBoundingClientRect()
      glRef.current?.pointer({ x: e.clientX - box.left, y: e.clientY - box.top })
    }
    const leave = () => glRef.current?.pointer(null)
    wall.addEventListener('pointermove', move)
    wall.addEventListener('pointerleave', leave)
    return () => {
      cancelled = true
      wall.removeEventListener('pointermove', move)
      wall.removeEventListener('pointerleave', leave)
      engine?.destroy()
      glRef.current = null
    }
  }, [])

  // La sélection décide, comme dans l'app : la plus ancienne des deux images cochées cède sa place.
  const pick = (id: AdapterId) => setPair((p) => (p.includes(id) ? p : [p[1], id]))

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
              <KeyLinks />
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
                <legend className="lbl">{t.hero.choose}</legend>
                <div className="picks">
                  {cases.map((c, i) => (
                    <label key={c.slug} className="pick">
                      <input
                        type="radio"
                        name="prompt"
                        checked={i === index}
                        onChange={() => {
                          setChanged(true)
                          setIndex(i)
                        }}
                      />
                      <Image src={imageSrc(c.slug, SCENE_MODEL)} width={96} height={54} alt="" />
                      <span className="mono" aria-hidden="true">
                        {two(i + 1)}
                      </span>
                      <span className="sr">{c.prompt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="wall-wrap" ref={wallRef} data-gl={gl}>
            <ul className="wall" aria-label={t.hero.wall} data-changed={changed}>
              {ALL_MODELS.map((id, i) => {
                const side = pair.indexOf(id)
                return (
                  <li key={id} style={{ '--i': i } as CSSProperties}>
                    <button type="button" className="frame" aria-pressed={side >= 0} onClick={() => pick(id)}>
                      <Tile
                        key={current.slug}
                        src={imageSrc(current.slug, id)}
                        alt={`${t.hero.by} ${MODELS[id].name}`}
                        wait={changed}
                        preload={!changed && i < 4}
                        onReady={(img) => glRef.current?.setImage(i, img)}
                      />
                      {side >= 0 && <span className="side mono">{side === 0 ? t.hero.left : t.hero.right}</span>}
                    </button>
                    <p className="cap meta">
                      <span className="n">{two(i + 1)}</span>
                      <span className="nm">{MODELS[id].name}</span>
                      <span className="pr">{formatEur(DEFAULT_PRICING[id])}</span>
                    </p>
                  </li>
                )
              })}
            </ul>
            <canvas className="wall-gl" ref={canvasRef} aria-hidden="true" />
            </div>
            <div className="wall-foot">
              <p className="meta">{t.hero.total(TOTAL)}</p>
              <p className="meta pick-hint">
                {t.hero.pick}{' '}
                <a className="link" href="#comparer">
                  {t.hero.compareNow(MODELS[pair[0]].name, MODELS[pair[1]].name)}
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="pitch" aria-label={t.hero.eyebrow}>
          <p className="grid">
            <span className="words">
              {/* Chaque mot s'encre à son tour au défilement (CSS seul) ; le texte reste un seul paragraphe lisible. */}
              {PITCH.map((word, i) => (
                <span key={i} className={word.strong ? 'w strong' : 'w'} style={{ '--w': i / PITCH.length } as CSSProperties}>
                  {word.text}{' '}
                </span>
              ))}
            </span>
          </p>
        </section>

        <Compare current={current} pair={pair} onPair={setPair} />
        {children}
        <RequestSection current={current} />
        {after}
      </main>
    </>
  )
}

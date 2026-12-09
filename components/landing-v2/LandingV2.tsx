import Image from 'next/image'
import { MODELS } from '@/lib/adapters/capabilities'
import { landingFr } from '@/lib/i18n/landing-fr'
import { landingV2Fr as t } from '@/lib/i18n/landing-v2-fr'
import { ALL_MODELS, IMAGE_H, IMAGE_W, imageSrc, LANDING_PROMPTS, SCENE_MODEL } from '@/lib/landing/content'
import { wallCases } from '@/lib/landing/v2'
import KeyLinks from './KeyLinks'
import Story from './Story'

const REPO = 'https://github.com/samuelboulery/obskura'
const ROUTE = `${REPO}/blob/main/app/api/generate/route.ts`
const INSTALL = `git clone ${REPO}.git
cd obskura
pnpm install
pnpm dev`

/**
 * Le mot géant du pied est une fenêtre sur les images : une sortie par prompt,
 * servie par l'optimiseur d'images en 640 px.
 */
const GIANT_IMAGES = LANDING_PROMPTS.map(
  (p) => `url("/_next/image?url=${encodeURIComponent(imageSrc(p.slug, SCENE_MODEL))}&w=640&q=75")`
).join(', ')

const two = (n: number) => String(n).padStart(2, '0')

/**
 * Proposition « planche contact » : la matrice prompts × modèles est la seule
 * source de couleur. Rendu serveur, tout existe sans JS ; le mouvement est en
 * CSS seul (`v2.css`), coupé sous `prefers-reduced-motion`.
 * `landing` + `data-mode="static"` : reprend les primitives de `landing.css`.
 */
export default function LandingV2() {
  return (
    <div className="landing v2" data-mode="static">
      <Story cases={wallCases()} repo={REPO} after={<Source />}>
        <Sheet />
        <Steps />
      </Story>

      <footer className="v2-foot">
        <div className="grid">
          <p className="closing" data-rise>
            {t.foot.title}
          </p>
          <div className="acts" data-rise>
            <a className="btn-ink big" href="/app">
              {t.hero.open}
            </a>
            <a className="btn-line big" href={REPO}>
              {t.hero.source}
            </a>
            <p className="meta">{t.hero.reassure}</p>
          </div>
        </div>
        <p className="giant" aria-hidden="true" style={{ backgroundImage: GIANT_IMAGES }}>
          Obskura
        </p>
        <p className="colophon meta grid">
          <span>{t.foot.colophon}</span>
        </p>
      </footer>
    </div>
  )
}

function Sheet() {
  return (
    <section className="section bleed" id="planche" aria-labelledby="planche-t">
      <div className="grid">
        <div className="sec-head major" data-rise>
          <p className="lbl">
            <span className="num">03</span> {t.sheet.eyebrow}
          </p>
          <h2 id="planche-t">{t.sheet.title}</h2>
          <p>{t.sheet.body}</p>
        </div>
      </div>
      <div className="sheet">
        <ol className="sheet-legend" aria-label={t.sheet.legend}>
          {ALL_MODELS.map((id, i) => (
            <li key={id} className="mono">
              <span className="n">{two(i + 1)}</span> {MODELS[id].name}
            </li>
          ))}
        </ol>
        {LANDING_PROMPTS.map((p, row) => (
          <figure key={p.slug} className="sheet-row" data-rise>
            <figcaption>
              <span className="mono n">{two(row + 1)}</span>
              <h3>{p.prompt}</h3>
            </figcaption>
            <ul>
              {ALL_MODELS.map((id, i) => (
                <li key={id}>
                  <Image
                    src={imageSrc(p.slug, id)}
                    width={IMAGE_W}
                    height={IMAGE_H}
                    sizes="(max-width: 900px) 25vw, 11vw"
                    alt={`${t.hero.by} ${MODELS[id].name}`}
                  />
                  <span className="mono n" aria-hidden="true">
                    {two(i + 1)}
                  </span>
                </li>
              ))}
            </ul>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section className="section tight" id="demarrer" aria-labelledby="demarrer-t">
      <div className="grid">
        <div className="sec-head wide" data-rise>
          <p className="lbl">
            <span className="num">04</span> {t.steps.eyebrow}
          </p>
          <h2 id="demarrer-t">{t.steps.title}</h2>
        </div>
        <ol className="steps">
          {t.steps.items.map((step, i) => (
            <li key={step.title} data-rise>
              <span className="digit" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              {i === 0 && <KeyLinks />}
            </li>
          ))}
        </ol>
        <div className="mid-cta" data-rise>
          <a className="btn-ink big" href="/app">
            {t.steps.cta}
          </a>
          <p className="meta">{t.hero.reassure}</p>
        </div>
      </div>
    </section>
  )
}

function Source() {
  const { nodes, wires } = landingFr.source
  return (
    <section className="section" id="code" aria-labelledby="code-t">
      <div className="grid">
        <div className="sec-head" data-rise>
          <p className="lbl">
            <span className="num">06</span> {t.source.eyebrow}
          </p>
          <h2 id="code-t">{t.source.title}</h2>
        </div>
        <div className="sec-head side" data-rise>
          <p>{t.source.body}</p>
          <a className="txt link" href={ROUTE}>
            {t.source.route}
          </a>
          <pre className="install" aria-label={t.source.install} tabIndex={0}>
            {INSTALL}
          </pre>
        </div>
        <div className="flow" data-rise>
          {nodes.map((node, i) => (
            <FlowStep key={node.label} node={node} wire={wires[i]} />
          ))}
        </div>
      </div>
    </section>
  )
}

interface FlowStepProps {
  node: { label: string; title: string; items: string[] }
  wire?: string
}

function FlowStep({ node, wire }: FlowStepProps) {
  return (
    <>
      <div className="node">
        <span className="lbl">{node.label}</span>
        <b>{node.title}</b>
        <ul>
          {node.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      {wire && (
        <div className="wire">
          <p className="lbl">{wire}</p>
        </div>
      )}
    </>
  )
}

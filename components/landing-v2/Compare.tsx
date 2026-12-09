'use client'

import Image from 'next/image'
import { useState, type CSSProperties } from 'react'
import { MODELS } from '@/lib/adapters/capabilities'
import { landingV2Fr as t } from '@/lib/i18n/landing-v2-fr'
import { ALL_MODELS, IMAGE_H, IMAGE_W, imageSrc } from '@/lib/landing/content'
import { differs, type SentCell, type WallCase } from '@/lib/landing/v2'
import type { AdapterId } from '@/lib/types'
import type { Pair } from './Story'

interface ModelSelectProps {
  label: string
  value: AdapterId
  /** Le modèle d'en face : le choisir des deux côtés ne comparerait rien. */
  taken: AdapterId
  onChange: (id: AdapterId) => void
}

function ModelSelect({ label, value, taken, onChange }: ModelSelectProps) {
  return (
    <label className="model-select">
      <span className="lbl">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value as AdapterId)}>
        {ALL_MODELS.map((id) => (
          <option key={id} value={id} disabled={id === taken}>
            {MODELS[id].name}
          </option>
        ))}
      </select>
    </label>
  )
}

/** La valeur réglée ; en retrait, ce qui part vraiment quand le fournisseur la traduit. */
function Cell({ cell }: { cell: SentCell }) {
  if (cell.sent === null) return <td className="off">{t.compare.unread}</td>
  return (
    <td>
      {cell.asked}
      {cell.sent !== cell.asked && (
        <span className="as">
          {t.compare.sentAs} {cell.sent}
        </span>
      )}
    </td>
  )
}

interface CompareProps {
  current: WallCase
  pair: Pair
  onPair: (pair: Pair) => void
}

/** N'importe quelle paire parmi les huit : côte à côte ou au curseur, et la liste des écarts. */
export default function Compare({ current, pair, onPair }: CompareProps) {
  const [x, setX] = useState(50)
  const [view, setView] = useState<'side' | 'slide'>('side')
  const [a, b] = pair
  const nameA = MODELS[a].name
  const nameB = MODELS[b].name
  const gaps = current.rows.filter((row) => differs(row.cells[a], row.cells[b])).length
  const shot = (id: AdapterId, className?: string) => (
    <Image
      key={`${current.slug}-${id}`}
      className={className}
      src={imageSrc(current.slug, id)}
      width={IMAGE_W}
      height={IMAGE_H}
      sizes={view === 'side' ? '(max-width: 900px) 100vw, 50vw' : '(max-width: 900px) 100vw, 1324px'}
      alt={`${t.hero.by} ${MODELS[id].name}`}
    />
  )

  return (
    <section className="section" id="comparer" aria-labelledby="comparer-t">
      <div className="grid">
        <div className="sec-head major" data-rise>
          <p className="lbl">
            <span className="num">02</span> {t.compare.eyebrow}
          </p>
          <h2 id="comparer-t">{t.compare.title}</h2>
          <p>{t.compare.body}</p>
        </div>

        <div className="pair-bar">
          <ModelSelect label={t.compare.left} value={a} taken={b} onChange={(id) => onPair([id, b])} />
          <fieldset className="seg">
            <legend className="sr">{t.compare.view}</legend>
            {(['side', 'slide'] as const).map((v) => (
              <label key={v}>
                <input type="radio" name="compare-view" checked={view === v} onChange={() => setView(v)} />
                <span>{t.compare[v]}</span>
              </label>
            ))}
          </fieldset>
          <ModelSelect label={t.compare.right} value={b} taken={a} onChange={(id) => onPair([a, id])} />
        </div>

        <div className="compare-wrap">
          {view === 'side' ? (
            <div className="pair">
              {[a, b].map((id) => (
                <figure key={id}>
                  {shot(id)}
                  <figcaption className="meta">{MODELS[id].name}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="compare" style={{ '--x': `${x}%` } as CSSProperties}>
              {shot(a, 'a')}
              {shot(b, 'b')}
              <input
                type="range"
                min={0}
                max={100}
                value={x}
                onChange={(e) => setX(Number(e.target.value))}
                aria-label={`${t.compare.slider} ${nameA} ${t.compare.against} ${nameB}`}
                aria-valuetext={`${x} %`}
              />
              <span className="divider" aria-hidden="true" />
              <span className="tag a meta">{nameA}</span>
              <span className="tag b meta">{nameB}</span>
            </div>
          )}
          <p className="compare-cap meta">
            <span>{current.prompt}</span>
            {view === 'slide' && <span>{t.compare.hint}</span>}
          </p>
        </div>

        <div className="diff" data-rise>
          <table>
            <caption className="meta" aria-live="polite">
              {t.compare.count(gaps)}
            </caption>
            <thead>
              <tr>
                <th scope="col">{t.compare.setting}</th>
                <th scope="col">
                  <span className="sr">{t.compare.gap}</span>
                </th>
                <th scope="col">{nameA}</th>
                <th scope="col">{nameB}</th>
              </tr>
            </thead>
            <tbody>
              {current.rows.map((row) => {
                const gap = differs(row.cells[a], row.cells[b])
                return (
                  <tr key={row.label} className={gap ? 'gap' : undefined}>
                    <th scope="row">{row.label}</th>
                    <td className={gap ? 'ne' : 'eq'}>
                      <span aria-hidden="true">{gap ? '≠' : '='}</span>
                      <span className="sr">{gap ? t.compare.different : t.compare.same}</span>
                    </td>
                    <Cell cell={row.cells[a]} />
                    <Cell cell={row.cells[b]} />
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="mid-cta" data-rise>
          <a className="btn-ink big" href="/app">
            {t.compare.cta}
          </a>
          <p className="meta">{t.hero.reassure}</p>
        </div>
      </div>
    </section>
  )
}

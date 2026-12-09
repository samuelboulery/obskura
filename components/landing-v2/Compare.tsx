'use client'

import Image from 'next/image'
import { useState, type CSSProperties } from 'react'
import { MODELS } from '@/lib/adapters/capabilities'
import { landingV2Fr as t } from '@/lib/i18n/landing-v2-fr'
import { ALL_MODELS, COMPARE_MODEL, IMAGE_H, IMAGE_W, imageSrc, SCENE_MODEL } from '@/lib/landing/content'
import type { WallCase } from '@/lib/landing/v2'
import type { AdapterId } from '@/lib/types'

interface ModelSelectProps {
  label: string
  value: AdapterId
  onChange: (id: AdapterId) => void
}

function ModelSelect({ label, value, onChange }: ModelSelectProps) {
  return (
    <label className="model-select">
      <span className="lbl">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value as AdapterId)}>
        {ALL_MODELS.map((id) => (
          <option key={id} value={id}>
            {MODELS[id].name}
          </option>
        ))}
      </select>
    </label>
  )
}

/** N'importe quelle paire parmi les huit : curseur au clavier, liste des écarts. */
export default function Compare({ current }: { current: WallCase }) {
  const [x, setX] = useState(50)
  const [a, setA] = useState<AdapterId>(SCENE_MODEL)
  const [b, setB] = useState<AdapterId>(COMPARE_MODEL)
  const nameA = MODELS[a].name
  const nameB = MODELS[b].name
  const gaps = current.rows.filter((row) => row.values[a] !== row.values[b]).length

  return (
    <section className="section" id="comparer" aria-labelledby="comparer-t">
      <div className="grid">
        <div className="sec-head" data-rise>
          <p className="lbl">
            <span className="num">02</span> {t.compare.eyebrow}
          </p>
          <h2 id="comparer-t">{t.compare.title}</h2>
        </div>
        <div className="sec-head side" data-rise>
          <p>{t.compare.body}</p>
        </div>

        <div className="pair-bar" data-rise>
          <ModelSelect label={t.compare.left} value={a} onChange={setA} />
          <p className="meta" aria-live="polite">
            {t.compare.count(gaps)}
          </p>
          <ModelSelect label={t.compare.right} value={b} onChange={setB} />
        </div>

        <div className="compare-wrap" data-rise>
          <div className="compare" style={{ '--x': `${x}%` } as CSSProperties}>
            <Image className="a" src={imageSrc(current.slug, a)} width={IMAGE_W} height={IMAGE_H} sizes="100vw" alt={`${t.hero.by} ${nameA}`} />
            <Image className="b" src={imageSrc(current.slug, b)} width={IMAGE_W} height={IMAGE_H} sizes="100vw" alt={`${t.hero.by} ${nameB}`} />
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
          <p className="compare-cap meta">
            <span>{current.prompt}</span>
            <span>{t.compare.hint}</span>
          </p>
        </div>

        <div className="diff" data-rise>
          <table>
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
                const same = row.values[a] === row.values[b]
                return (
                  <tr key={row.label} className={same ? undefined : 'gap'}>
                    <th scope="row">{row.label}</th>
                    <td className={same ? 'eq' : 'ne'}>
                      <span aria-hidden="true">{same ? '=' : '≠'}</span>
                      <span className="sr">{same ? t.compare.same : t.compare.different}</span>
                    </td>
                    {[row.values[a], row.values[b]].map((value, i) =>
                      value === null ? (
                        <td key={i} className="off">
                          {t.compare.ignored}
                        </td>
                      ) : (
                        <td key={i}>{value}</td>
                      )
                    )}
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

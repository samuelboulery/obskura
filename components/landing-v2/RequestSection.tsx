'use client'

import { useState } from 'react'
import { MODELS } from '@/lib/adapters/capabilities'
import { DEFAULT_PRICING, formatEur } from '@/lib/atelier/cost'
import { landingV2Fr as t } from '@/lib/i18n/landing-v2-fr'
import { ALL_MODELS, SCENE_MODEL } from '@/lib/landing/content'
import { formatInt } from '@/lib/landing/format'
import type { WallCase } from '@/lib/landing/v2'
import type { AdapterId } from '@/lib/types'
import JsonView from '../landing/JsonView'

/** Changer de modèle barre les réglages qu'il ignore et réécrit le corps. */
export default function RequestSection({ current }: { current: WallCase }) {
  const [model, setModel] = useState<AdapterId>(SCENE_MODEL)
  const payload = current.payloads[model]
  const ignored = current.settings.filter((s) => s.ignoredBy.includes(model))

  return (
    <section className="section" id="requete" aria-labelledby="requete-t">
      <div className="grid">
        <div className="sec-head narrow" data-rise>
          <p className="lbl">
            <span className="num">05</span> {t.request.eyebrow}
          </p>
          <h2 id="requete-t">{t.request.title}</h2>
          <p>{t.request.body}</p>
          <fieldset className="models">
            <legend className="sr">{t.request.legend}</legend>
            {ALL_MODELS.map((id) => (
              <label className="model" key={id}>
                <input type="radio" name="request-model" value={id} checked={id === model} onChange={() => setModel(id)} />
                <span className="mark" aria-hidden="true" />
                <span className="nm">
                  <b>{MODELS[id].name}</b>
                  <span>
                    {MODELS[id].provider} · {current.payloads[id].upstream}
                  </span>
                </span>
                <span className="pr">
                  {formatEur(DEFAULT_PRICING[id])} {t.hero.perImage}
                </span>
              </label>
            ))}
          </fieldset>
          <p className="meta">{t.request.pricing}</p>
        </div>
        <div className="prune" data-rise>
          <div>
            <p className="lbl" style={{ marginBottom: 12 }}>
              {t.request.settings}
            </p>
            <p className="meta" style={{ marginBottom: 12 }}>
              {t.request.struckHint}
            </p>
            <ul className="settings">
              {current.settings.map((s) => {
                const off = s.ignoredBy.includes(model)
                return (
                  <li className={`chip${off ? ' ignored' : ''}`} key={s.param}>
                    <small>{s.label}</small>
                    {s.value}
                    {off && <span className="sr">({t.request.struck})</span>}
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="inspector">
            <div className="insp-head mono">
              <span className="method">POST</span>
              <span>{payload.upstream}</span>
              <span className="sp" />
              <span>
                <b>{formatInt(payload.bytes)}</b> {t.request.bytes}
              </span>
            </div>
            <div className="insp-body" role="group" aria-label={`${t.request.bodyOf} ${MODELS[model].name}`}>
              <JsonView text={payload.text} />
            </div>
            <div className="insp-note">
              <span className="lbl">{t.request.ignored}</span>
              <span className="ignored-list meta" aria-live="polite">
                {ignored.length ? ignored.map((s) => s.label).join(' · ') : t.request.none}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

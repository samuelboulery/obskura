import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { CheckIcon, CopyIcon, ArrowsOutSimpleIcon, LockSimpleIcon, LockSimpleOpenIcon, CaretDownIcon } from '@phosphor-icons/react/dist/ssr'
import { MODELS } from '@/lib/adapters/capabilities'
import { proofsFr as t } from '@/lib/i18n/proofs-fr'
import { IMAGE_W, IMAGE_H, imageSrc } from '@/lib/landing/content'
import { exampleHref } from '@/lib/landing/example'
import { editions, printOrder, type Pair, type Proof, type Side } from '@/lib/landing/proofs'
import type { AdapterId } from '@/lib/types'
import Book from './Book'
import styles from './proofs.module.css'

interface Props {
  proof: Proof
  pair: Pair
  direction: 1 | -1
  locked: boolean
  onLock: () => void
  onTurn: (index: number) => void
  onModel: (side: Side, model: AdapterId) => void
  onInspect: (side: Side) => void
}

function Print({ side, src, alt, name, onInspect }: {
  side: Side; src: string; alt: string; name: string; onInspect: () => void
}) {
  const [failed, setFailed] = useState(false)
  return (
    <button className={styles.enlarge} type="button" onClick={failed ? () => setFailed(false) : onInspect}
      aria-describedby={failed ? undefined : 'page-' + side}
      aria-label={(failed ? t.book.failure : t.book.preview) + ' · ' + name}>
      {failed ? <span role="alert" className={styles.failed}>{t.book.failure}</span> : <>
        <Image id={'page-' + side} unoptimized width={IMAGE_W} height={IMAGE_H} alt={alt} src={src}
          onError={() => setFailed(true)} />
        <span><ArrowsOutSimpleIcon size={20} /></span>
      </>}
    </button>
  )
}

export default function Comparison({ proof, pair, direction, locked, onLock, onTurn, onModel, onInspect }: Props) {
  const { slug, prompt } = proof
  const scene = t.editions[slug]
  const start = useRef<{ x: number; y: number } | null>(null)
  const current = editions.findIndex(item => item.slug === slug)
  function adjacent(step: number) {
    return (current + step + editions.length) % editions.length
  }
  function leaf(side: Side) {
    const id = pair[side]
    const { name, provider } = MODELS[id]
    return (
      <>
        <Print key={imageSrc(slug, id)} side={side} src={imageSrc(slug, id)} name={name}
          alt={scene.alts[printOrder.indexOf(id)]} onInspect={() => onInspect(side)} />
        <div className={styles.caption}>
          <label>
            <span>{name}</span>
            <CaretDownIcon size={15} />
            <select aria-label={t.book.side[side]} value={id}
              onChange={event => onModel(side, event.target.value as AdapterId)}>
              {printOrder.map(model => <option key={model} value={model}>{MODELS[model].name}</option>)}
            </select>
          </label>
          <span>{provider}</span>
        </div>
      </>
    )
  }
  return (
    <section className={styles.comparison} id="livre" aria-labelledby="titre-livre">
      <div className={styles.heading}>
        <h2 id="titre-livre">{t.book.title}</h2>
        <p aria-live="polite">{scene.question}</p>
      </div>
      <div className={styles.binding}
        onTouchStart={event => {
          const touch = event.touches[0]
          start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
        }}
        onTouchCancel={() => { start.current = null }}
        onTouchEnd={event => {
          if (!start.current) return
          const touch = event.changedTouches[0]
          const dx = touch.clientX - start.current.x
          const dy = touch.clientY - start.current.y
          start.current = null
          if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) onTurn(adjacent(dx < 0 ? 1 : -1))
        }}>
        <Book edition={slug} direction={direction}>{leaf(0)}{leaf(1)}</Book>
      </div>
      <div className={styles.seriesBar}>
        <div role="group" aria-label={t.book.series} className={styles.tabs}
          onKeyDown={event => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
            event.preventDefault()
            const buttons = Array.from(event.currentTarget.querySelectorAll('button'))
            const index = buttons.findIndex(button => button === event.target)
            const step = event.key === 'ArrowRight' ? 1 : -1
            const next = (index + step + buttons.length) % buttons.length
            buttons[next].focus({ preventScroll: true })
            onTurn(next)
          }}>
          {editions.map((item, index) => (
            <button type="button" key={item.slug} aria-pressed={slug === item.slug} onClick={() => onTurn(index)}>
              {t.editions[item.slug].title}
            </button>
          ))}
        </div>
        <button type="button" className={styles.lock} aria-pressed={locked} onClick={onLock}>
          {locked ? <LockSimpleIcon size={17} /> : <LockSimpleOpenIcon size={17} />}
          {t.book.keep}
        </button>
      </div>
      <Quotation key={slug} prompt={prompt} href={exampleHref(slug, pair)} />
    </section>
  )
}

function Quotation({ prompt, href }: { prompt: string; href: string }) {
  const [label, setLabel] = useState(t.book.copy)
  const quote = useRef<HTMLSpanElement>(null)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt)
      setLabel(t.book.copied)
    } catch {
      if (quote.current) window.getSelection()?.selectAllChildren(quote.current)
      setLabel(t.book.select)
    }
    if (!quote.current) return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setLabel(t.book.copy), 3200)
  }
  return (
    <div className={styles.quotation}>
      <blockquote>«&nbsp;<span ref={quote}>{prompt}</span>&nbsp;»</blockquote>
      <button type="button" onClick={copy} className={styles.copy} aria-label={label}>
        {label === t.book.copied ? <CheckIcon aria-hidden size={17} /> : <CopyIcon aria-hidden size={17} />}
        <span role="status">{label}</span>
      </button>
      <Link prefetch={false} href={href} className={styles.try}>{t.book.try}</Link>
    </div>
  )
}

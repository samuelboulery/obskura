'use client'

import Image from 'next/image'
import { useRef, type CSSProperties, type PointerEvent } from 'react'
import { MODELS } from '@/lib/adapters/capabilities'
import { proofsFr as t } from '@/lib/i18n/proofs-fr'
import { IMAGE_W, IMAGE_H, imageSrc } from '@/lib/landing/content'
import { printOrder, slot, type Subject } from '@/lib/landing/proofs'
import type { AdapterId } from '@/lib/types'
import { Arrow } from './Marks'
import styles from './fan.module.css'

type Props = {
  slug: Subject
  model: AdapterId
  onSelect: (id: AdapterId) => void
  onInspect: () => void
}

type Drag = { x: number; index: number; step: number; moved: boolean; pointer: number }
const count = printOrder.length

export default function PrintFan({ slug, model, onSelect, onInspect }: Props) {
  const active = printOrder.indexOf(model)
  const stack = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const suppressClick = useRef(false)

  function pick(index: number) {
    const next = ((index % count) + count) % count
    if (active === next) return
    const fan = stack.current!
    const front = fan.querySelectorAll('button')[next]
    if (fan.contains(document.activeElement)) front.focus({ preventScroll: true })
    if (!drag.current?.moved && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      front.getAnimations().filter(a => a.id === 'lift').forEach(a => a.cancel())
      front.animate([
        { translate: '0 0' },
        { translate: Math.sign(slot(next, active)) * 10 + '% -13%', offset: .36 },
        { translate: '0 0' },
      ], { id: 'lift', duration: 720, easing: 'cubic-bezier(.36,.03,.19,1)' })
    }
    onSelect(printOrder[next])
  }

  function begin(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || e.button !== 0) return
    suppressClick.current = false
    drag.current = {
      x: e.clientX, index: active, step: Math.max(42, e.currentTarget.offsetWidth * .19),
      moved: false, pointer: e.pointerId,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current
    if (!gesture || gesture.pointer !== e.pointerId) return
    const dx = gesture.x - e.clientX
    if (!gesture.moved && Math.abs(dx) < 8) return
    gesture.moved = true
    suppressClick.current = true
    const shift = dx / gesture.step
    const steps = Math.round(shift)
    const fan = e.currentTarget
    fan.dataset.dragging = 'true'
    fan.style.setProperty('--shift', (steps - shift) * gesture.step * .68 + 'px')
    pick(gesture.index + steps)
  }

  function release(e: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointer !== e.pointerId) return
    e.currentTarget.style.removeProperty('--shift')
    delete e.currentTarget.dataset.dragging
    drag.current = null
  }

  return (
    <div className={styles.scene} role="group" aria-label={t.hero.group}
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault()
          pick(active + (event.key === 'ArrowRight' ? 1 : -1))
        }
      }}>
      <div className={styles.stack} ref={stack} onPointerMove={move}
        onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}>
        {printOrder.map((id, i) => {
          const offset = slot(i, active)
          const distance = Math.abs(offset)
          const style = {
            '--position': offset, '--drop': (distance ** 2 * .94 + (distance ? 4 : 0)) + '%',
            '--angle': (offset * 10.1 + 2.7) + 'deg', '--delay': distance * 48 + 'ms',
            zIndex: count - distance,
          } as CSSProperties
          return (
            <button type="button" className={styles.print} key={id} style={style}
              data-current={i === active} tabIndex={i === active ? 0 : -1}
              aria-label={(i === active ? t.hero.inspect : t.hero.pick) + ' · ' + MODELS[id].name}
              aria-describedby={'tirage-' + i}
              onPointerDown={begin}
              onClick={e => {
                if (e.detail && suppressClick.current) return
                if (i === active) onInspect()
                else pick(i)
              }}>
              <Image id={'tirage-' + i} src={imageSrc(slug, id)} alt={t.editions[slug].alts[i]}
                width={IMAGE_W} height={IMAGE_H} sizes="(max-width: 660px) 57vw, (max-aspect-ratio: 11/10) 43vw, 35vw"
                draggable={false} loading="eager" fetchPriority={i === active ? 'high' : 'low'} />
            </button>
          )
        })}
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label={t.hero.previous} onClick={() => pick(active - 1)}><Arrow angle={180} /></button>
        <span role="status" aria-atomic="true"><span key={model}>{MODELS[model].name}</span></span>
        <button type="button" aria-label={t.hero.next} onClick={() => pick(active + 1)}><Arrow /></button>
      </div>
    </div>
  )
}

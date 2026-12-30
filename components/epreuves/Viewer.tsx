import Image from 'next/image'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { XIcon, ArrowsLeftRightIcon } from '@phosphor-icons/react/dist/ssr'
import { MODELS } from '@/lib/adapters/capabilities'
import { proofsFr as t } from '@/lib/i18n/proofs-fr'
import { IMAGE_W, IMAGE_H, imageSrc } from '@/lib/landing/content'
import { printOrder, type Pair, type Proof, type Side } from '@/lib/landing/proofs'
import styles from './proofs.module.css'

interface LightboxProps {
  title: string
  onClose: () => void
  onSwitch?: () => void
  children: ReactNode
}

export function Lightbox({ title, onClose, onSwitch, children }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const node = dialog.current!
    const trigger = document.activeElement
    node.showModal()
    return () => {
      node.close()
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog ref={dialog} aria-label={title} className={styles.viewer}
      onCancel={onClose}
      onKeyDown={event => {
        if (onSwitch && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
          event.preventDefault()
          onSwitch()
        }
      }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <button className={styles.close} type="button" onClick={onClose} aria-label={t.book.close}><XIcon size={28} /></button>
      {children}
    </dialog>
  )
}

interface Props {
  proof: Proof
  pair: Pair
  side: Side
  onSide: (side: Side) => void
  onClose: () => void
}

export default function Viewer({ proof, pair, side, onSide, onClose }: Props) {
  const alts = t.editions[proof.slug].alts
  const swap = () => onSide(side === 0 ? 1 : 0)
  return (
    <Lightbox title={t.book.full} onClose={onClose} onSwitch={swap}>
      <button type="button" className={styles.photo} onClick={swap} aria-label={t.book.other} aria-describedby="image-description">
        {pair.map((id, i) => (
          <Image unoptimized key={id} src={imageSrc(proof.slug, id)} alt={alts[printOrder.indexOf(id)]}
            width={IMAGE_W} height={IMAGE_H} aria-hidden={i !== side} />
        ))}
      </button>
      <div>
        <span role="status" aria-atomic="true">
          {MODELS[pair[side]].name}
          <span className="sr-only" id="image-description">. {alts[printOrder.indexOf(pair[side])]}</span>
        </span>
        <button type="button" onClick={swap}><ArrowsLeftRightIcon size={19} />{t.book.other}</button>
      </div>
    </Lightbox>
  )
}

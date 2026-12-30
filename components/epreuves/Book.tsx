'use client'

import { Component, createRef, type ReactNode } from 'react'
import styles from './book.module.css'

interface BookProps {
  edition: string
  direction: 1 | -1
  children: [ReactNode, ReactNode]
}

type Spread = [HTMLElement, HTMLElement]

function copyPage(page: HTMLElement) {
  const copy = page.cloneNode(true) as HTMLElement
  copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'))
  // The caption already contains the model name. Keep only the printed content.
  copy.querySelectorAll('select').forEach((select) => select.remove())
  copy.querySelectorAll('button').forEach((button) => {
    const print = document.createElement('div')
    print.className = button.className
    print.append(...Array.from(button.childNodes))
    button.replaceWith(print)
  })
  copy.querySelectorAll('img').forEach((img) => { img.loading = 'eager' })
  return copy
}

/**
 * Capture just before React replaces the images. The two real pages stay mounted
 * and keep focus. The temporary, inert leaf has the old image on its front and
 * the incoming image on its reverse.
 */
export default class Book extends Component<BookProps, object, Spread | null> {
  private left = createRef<HTMLDivElement>()
  private right = createRef<HTMLDivElement>()
  private overlay = createRef<HTMLDivElement>()
  private waiting?: Spread
  private stop?: () => void
  private interrupt = () => this.stop?.()

  getSnapshotBeforeUpdate(previous: BookProps): Spread | null {
    if (previous.edition === this.props.edition) return null
    const { top, bottom } = this.overlay.current!.getBoundingClientRect()
    if (bottom <= 0 || top >= innerHeight || matchMedia('(prefers-reduced-motion: reduce)').matches) return null
    return this.waiting ?? [copyPage(this.left.current!), copyPage(this.right.current!)]
  }

  componentDidUpdate(previous: BookProps, _: object, old: Spread | null) {
    if (previous.edition === this.props.edition) return
    this.stop?.()
    if (!old) return

    const forward = this.props.direction === 1
    const [under, front] = forward ? old : [old[1], old[0]]
    const back = forward ? this.left.current! : this.right.current!
    const overlay = this.overlay.current!
    const leaf = document.createElement('div')
    this.waiting = old
    leaf.className = styles.leaf
    overlay.dataset.direction = forward ? 'next' : 'previous'
    leaf.append(front)
    overlay.append(under, leaf)

    let timeout: ReturnType<typeof setTimeout> | undefined
    const finish = (event?: AnimationEvent) => {
      if (event && event.target !== leaf) return
      clearTimeout(timeout)
      overlay.removeAttribute('data-loading')
      leaf.removeEventListener('animationend', finish)
      leaf.removeEventListener('animationcancel', finish)
      overlay.replaceChildren()
      this.waiting = undefined
      this.stop = undefined
    }
    overlay.dataset.loading = 'true'
    this.stop = finish

    // Hold the previous spread until both new prints have pixels to reveal.
    const images = [this.left.current!, this.right.current!].flatMap((page) =>
      Array.from(page.querySelectorAll('img'))
    )
    void Promise.all(images.map((image) => image.decode())).then(() => {
      if (!leaf.isConnected) return
      overlay.removeAttribute('data-loading')
      this.waiting = undefined
      leaf.append(copyPage(back))
      leaf.addEventListener('animationend', finish)
      leaf.addEventListener('animationcancel', finish)
      leaf.classList.add(styles.turn)
      timeout = setTimeout(finish, 1400)
    }, () => {
      // Reveal the retry control, never turn a blank page.
      if (leaf.isConnected) finish()
    })
  }

  componentWillUnmount() {
    this.stop?.()
  }

  render() {
    return (
      <div className={styles.book} onFocusCapture={this.interrupt} onPointerDownCapture={this.interrupt}>
        <div ref={this.left} className={`${styles.page} ${styles.left}`}>{this.props.children[0]}</div>
        <div ref={this.right} className={`${styles.page} ${styles.right}`}>{this.props.children[1]}</div>
        <div className={styles.overlay} ref={this.overlay} inert aria-hidden="true" />
      </div>
    )
  }
}

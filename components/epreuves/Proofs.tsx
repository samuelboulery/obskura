'use client'

import Link from 'next/link'
import { useState } from 'react'
import { proofsFr as t } from '@/lib/i18n/proofs-fr'
import { editions, selectModel, type Pair, type Proof, type Side } from '@/lib/landing/proofs'
import type { AdapterId } from '@/lib/types'
import { Arrow, Brand } from './Marks'
import PrintFan from './PrintFan'
import Comparison from './Comparison'
import Viewer from './Viewer'
import Workshop from './Workshop'
import styles from './proofs.module.css'

const repo = 'https://github.com/samuelboulery/obskura'

export default function Proofs({ cases }: { cases: Proof[] }) {
  const [edition, setEdition] = useState(0)
  const [pair, setPair] = useState<Pair>(editions[0].pair)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [locked, setLocked] = useState(false)
  const [viewer, setViewer] = useState<Side | null>(null)
  const proof = cases.find(item => item.slug === editions[edition].slug)!

  function choose(side: Side, model: AdapterId) {
    setPair(current => selectModel(current, side, model))
  }

  function turn(index: number) {
    if (index === edition) return
    const distance = index - edition
    const wraps = Math.abs(distance) === editions.length - 1
    setDirection((distance > 0) !== wraps ? 1 : -1)
    setEdition(index)
    if (!locked) setPair(editions[index].pair)
  }

  return (
    <div id="haut" className={styles.landing}>
      <header className={styles.hero}>
        <nav className={styles.navigation}>
          <Brand />
          <div className={styles.links}>
            <a className={styles.subtle} href="#principe">{t.nav.about}</a>
            <a className={styles.subtle} href={repo}>{t.nav.source}</a>
            <Link href="/app" prefetch={false} className={styles.action}>{t.nav.open}<Arrow angle={-45} /></Link>
          </div>
        </nav>
        <PrintFan slug={proof.slug} model={pair[0]} onSelect={model => choose(0, model)} onInspect={() => setViewer(0)} />
        <div className={styles.intro}>
          <h1>{t.hero.first}<br />{t.hero.second}</h1>
          <div>
            <p>{t.hero.lead}</p>
            <a className={styles.action} href="#livre">{t.hero.compare}<Arrow angle={90} /></a>
          </div>
        </div>
      </header>
      <main>
        <Comparison proof={proof} pair={pair} direction={direction} locked={locked}
          onLock={() => setLocked(!locked)} onInspect={setViewer} onModel={choose} onTurn={turn} />
        <Workshop proof={proof} pair={pair} />
      </main>
      <footer className={styles.footer}>
        <Brand />
        <a href={repo}>{t.end.github}<Arrow angle={-45} /></a>
        <a href="#haut">{t.end.back}<Arrow angle={-90} /></a>
      </footer>
      {viewer !== null && <Viewer proof={proof} pair={pair} side={viewer} onSide={setViewer} onClose={() => setViewer(null)} />}
    </div>
  )
}

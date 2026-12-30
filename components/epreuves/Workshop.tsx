import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { ArrowsOutSimpleIcon } from '@phosphor-icons/react/dist/ssr'
import { MODELS } from '@/lib/adapters/capabilities'
import { proofsFr as t } from '@/lib/i18n/proofs-fr'
import { IMAGE_W, IMAGE_H, imageSrc } from '@/lib/landing/content'
import { exampleHref } from '@/lib/landing/example'
import type { Pair, Proof } from '@/lib/landing/proofs'
import { Arrow } from './Marks'
import { Lightbox } from './Viewer'
import styles from './proofs.module.css'

export default function Workshop({ proof, pair }: { proof: Proof; pair: Pair }) {
  const { workshop, end } = t
  const [preview, setPreview] = useState(false)
  const rows = proof.rows.filter(row => pair.some(id => row.cells[id].sent !== null))
  return (
    <>
      <section id="principe" className={styles.workshop} aria-labelledby="titre-principe">
        <div>
          <h2 id="titre-principe">{workshop.title}</h2>
          <p>{workshop.intro}</p>
          <button type="button" className={styles.peek} aria-label={workshop.peek} onClick={() => setPreview(true)}>
            <Image src="/atelier-epreuves.webp" sizes="(max-width: 820px) 90vw, 37vw"
              width={2160} height={1350} alt={workshop.alt} />
            <span>{workshop.caption}<ArrowsOutSimpleIcon size={18} /></span>
          </button>
          {preview && <Lightbox title={workshop.caption} onClose={() => setPreview(false)}>
            <Image src="/atelier-epreuves.webp" unoptimized className={styles.screen}
              width={2160} height={1350} alt={workshop.alt} />
          </Lightbox>}
        </div>
        <div className={styles.panels}>
          <details open>
            <summary>{workshop.settings}</summary>
            <table className={styles.settings}>
              <thead>
                <tr>
                  <th scope="col">{workshop.requested}</th>
                  {pair.map(id => <th scope="col" key={id}>{MODELS[id].name}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map(row => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {pair.map(id => {
                      const { sent } = row.cells[id]
                      return <td key={id}>{sent ? workshop.values[sent] ?? sent : <span>{workshop.ignored}</span>}</td>
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.footnote}>{workshop.priceNote}</p>
          </details>
          <details>
            <summary>{workshop.raw}</summary>
            <p>{workshop.detail}</p>
            {pair.map(id => (
              <div key={id} className={styles.request}>
                <h3>{MODELS[id].name}</h3>
                <pre><code>{proof.payloads[id].text}</code></pre>
              </div>
            ))}
          </details>
          <details>
            <summary>{workshop.reference}</summary>
            <p>{workshop.referenceText}</p>
          </details>
          <details>
            <summary>{workshop.export}</summary>
            <p>{workshop.exportText}</p>
          </details>
          <details>
            <summary>{workshop.local}</summary>
            <p>{workshop.localText}</p>
          </details>
        </div>
      </section>
      <section className={styles.closing}>
        <div className={styles.returns} aria-hidden="true">
          {pair.map(id => (
            <Image key={id} alt="" width={IMAGE_W} height={IMAGE_H}
              src={imageSrc(proof.slug, id)} sizes="(max-width: 700px) 57vw, 35vw" />
          ))}
        </div>
        <h2>{end.title}</h2>
        <p>{end.note}</p>
        <Link prefetch={false} href={exampleHref(proof.slug, pair)} className={styles.open}>{t.book.try}<Arrow angle={-45} /></Link>
      </section>
    </>
  )
}

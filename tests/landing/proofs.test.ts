import { describe, expect, it } from 'vitest'
import { ADAPTERS } from '@/lib/adapters/capabilities'
import { LANDING_IMAGES, LANDING_PROMPTS } from '@/lib/landing/content'
import { editions, printOrder, selectModel, slot } from '@/lib/landing/proofs'
import { proofsFr } from '@/lib/i18n/proofs-fr'
import { exampleHref, readExample } from '@/lib/landing/example'

describe('Les épreuves', () => {
  it('ne reprend que des prompts connus et deux modèles distincts, dans l’ordre choisi', () => {
    const url = new URL(exampleHref('bougie', ['nano-banana-3', 'gpt-image-2']), 'https://example.test')
    expect(readExample(url.search)).toEqual({
      prompt: LANDING_PROMPTS.find(p => p.slug === 'bougie')!.prompt,
      adapterId: 'nano-banana-3', parallelId: 'gpt-image-2',
    })
    expect(readExample('')).toBeNull()
    expect(readExample(url.search.replace('bougie', 'autre'))).toBeNull()
    expect(readExample(url.search.replace('gpt-image-2', 'nano-banana-3'))).toBeNull()
    expect(readExample(url.search.replace('gpt-image-2', 'unknown'))).toBeNull()
  })

  it('distribue chaque modèle une seule fois dans l’éventail, même au bouclage', () => {
    expect([...printOrder].sort()).toEqual([...ADAPTERS].sort())
    for (let i = 0; i < printOrder.length; i++) {
      const positions = printOrder.map((_, j) => slot(j, i))
      expect(positions[i]).toBe(0)
      expect(positions.sort((a,b) => a-b)).toEqual([-4,-3,-2,-1,0,1,2,3])
    }
  })

  it('propose une paire distincte et un descriptif par tirage pour les six prompts', () => {
    expect(editions.map(e => e.slug).sort()).toEqual(LANDING_PROMPTS.map(p => p.slug).sort())
    for (const { slug, pair } of editions) {
      expect(pair[0]).not.toBe(pair[1])
      expect(new Set(proofsFr.editions[slug].alts).size).toBe(printOrder.length)
      expect(LANDING_IMAGES[slug]).toEqual(expect.arrayContaining([...printOrder]))
    }
  })

  it('inverse la paire si on choisit le modèle de la page opposée', () => {
    const [a,b,c] = printOrder
    expect(selectModel([a,b], 0, b)).toEqual([b,a])
    expect(selectModel([a,b], 1, a)).toEqual([b,a])
    expect(selectModel([a,b], 1, c)).toEqual([a,c])
    expect(selectModel([a,b], 0, a)).toEqual([a,b])
  })
})

import type { AdapterId } from '@/lib/types'
import type { LandingPrompt } from './content'
import type { WallCase } from './v2'

export type Subject = LandingPrompt['slug']
export type Pair = readonly [AdapterId, AdapterId]
export type Side = 0 | 1
export type Proof = Pick<WallCase, 'slug' | 'prompt' | 'rows' | 'payloads'>

// L’ordre des tirages alterne les palettes, les deux premiers ouvrent le livre.
export const printOrder: readonly AdapterId[] = [
  'gpt-image-2.6-flare', 'nano-banana-3', 'gpt-image-2.5-flare', 'nano-banana-2.1',
  'gpt-image-2', 'gpt-image-2.5-sunburst', 'nano-banana-2', 'gpt-image-2.6-sunburst',
]

export const editions: readonly { slug: Subject; pair: Pair }[] = [
  { slug: 'comete', pair: ['gpt-image-2.6-flare', 'nano-banana-3'] },
  { slug: 'bougie', pair: ['gpt-image-2', 'nano-banana-3'] },
  { slug: 'serre', pair: ['gpt-image-2.6-flare', 'nano-banana-3'] },
  { slug: 'cuisine', pair: ['gpt-image-2.6-sunburst', 'nano-banana-3'] },
  { slug: 'bulle', pair: ['nano-banana-2.1', 'gpt-image-2.6-sunburst'] },
  { slug: 'allumette', pair: ['nano-banana-2.1', 'gpt-image-2.6-sunburst'] },
]

export function selectModel([left, right]: Pair, side: Side, model: AdapterId): Pair {
  const opposite = side === 0 ? right : left
  if (model === opposite) return [right, left]
  return side === 0 ? [model, right] : [left, model]
}

/** Distance signée au tirage actif sur la pile circulaire. */
export function slot(index: number, active: number) {
  const count = printOrder.length
  const half = Math.floor(count / 2)
  return (index - active + count + half) % count - half
}

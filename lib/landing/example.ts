import { ADAPTERS } from '@/lib/adapters/capabilities'
import { LANDING_PROMPTS } from './content'
import type { Pair, Subject } from './proofs'

export function exampleHref(subject: Subject, [first, second]: Pair) {
  return '/app?' + new URLSearchParams({ epreuve: subject, a: first, b: second })
}

// Le lien ne contient ni texte libre ni réglages privés. Aucun appel de génération.
export function readExample(search: string) {
  const params = new URLSearchParams(search)
  const scene = LANDING_PROMPTS.find(item => item.slug === params.get('epreuve'))
  const adapterId = ADAPTERS.find(id => id === params.get('a'))
  const parallelId = ADAPTERS.find(id => id === params.get('b'))
  if (!scene || !adapterId || !parallelId || adapterId === parallelId) return null
  return { prompt: scene.prompt, adapterId, parallelId }
}

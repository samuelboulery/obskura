import { ADAPTERS } from '@/lib/adapters/capabilities'
import { DEFAULT_PRICING, formatEur } from '@/lib/atelier/cost'
import type { AdapterId } from '@/lib/types'
import { DIFF_PARAMS, display, LABELS, landingCases, landingRequest, sentValue, type LandingCase } from './requests'

/** Ce qu'un modèle fait d'un réglage. */
export interface SentCell {
  /** La valeur réglée dans l'app (`16:9`, `2K`). */
  asked: string
  /** Ce qui part dans le corps (`1536x864`, `medium`) ; `null` : le modèle ne lit pas ce réglage. */
  sent: string | null
}

export interface SentRow {
  label: string
  cells: Record<AdapterId, SentCell>
}

export interface WallCase extends LandingCase {
  rows: SentRow[]
}

function byModel(cell: (id: AdapterId) => SentCell): Record<AdapterId, SentCell> {
  return Object.fromEntries(ADAPTERS.map((id) => [id, cell(id)])) as Record<AdapterId, SentCell>
}

/**
 * Deux modèles s'écartent sur un réglage quand l'un le lit et pas l'autre, ou
 * quand la valeur réglée diffère. `16:9` envoyé `1536x864` chez l'un et `16:9`
 * chez l'autre est le même réglage, traduit : pas un écart.
 */
export function differs(a: SentCell, b: SentCell): boolean {
  return (a.sent === null) !== (b.sent === null) || (a.sent !== null && a.asked !== b.asked)
}

/** Côté serveur seulement (voir `requests.ts`). Les écarts de n'importe quelle paire se lisent dans `rows`. */
export function wallCases(): WallCase[] {
  return landingCases().map((c) => ({
    ...c,
    rows: [
      ...DIFF_PARAMS.map((param) => ({
        label: LABELS[param],
        cells: byModel((id) => {
          const params = landingRequest(c, id).params
          return { asked: display(params[param]), sent: sentValue(id, param, params) }
        }),
      })),
      {
        label: 'coût estimé',
        cells: byModel((id) => ({ asked: formatEur(DEFAULT_PRICING[id]), sent: formatEur(DEFAULT_PRICING[id]) })),
      },
    ],
  }))
}

import { ADAPTERS } from '@/lib/adapters/capabilities'
import { DEFAULT_PRICING, formatEur } from '@/lib/atelier/cost'
import type { AdapterId } from '@/lib/types'
import { DIFF_PARAMS, LABELS, landingCases, landingRequest, sentValue, type LandingCase } from './requests'

/** Un réglage et ce que chaque modèle en reçoit ; `null` : le modèle l'ignore. */
export interface SentRow {
  label: string
  values: Record<AdapterId, string | null>
}

export interface WallCase extends LandingCase {
  rows: SentRow[]
}

function byModel(value: (id: AdapterId) => string | null): Record<AdapterId, string | null> {
  return Object.fromEntries(ADAPTERS.map((id) => [id, value(id)])) as Record<AdapterId, string | null>
}

/** Côté serveur seulement (voir `requests.ts`). Les écarts de n'importe quelle paire se lisent dans `rows`. */
export function wallCases(): WallCase[] {
  return landingCases().map((c) => ({
    ...c,
    rows: [
      ...DIFF_PARAMS.map((param) => ({
        label: LABELS[param],
        values: byModel((id) => sentValue(id, param, landingRequest(c, id).params)),
      })),
      { label: 'coût estimé', values: byModel((id) => formatEur(DEFAULT_PRICING[id])) },
    ],
  }))
}

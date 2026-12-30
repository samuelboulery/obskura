import { ImageResponse } from 'next/og'
import Mark from '@/components/atelier/Mark'

export const alt = 'Obskura — Un prompt. Huit visions. Comparateur de modèles d’image open source.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const PAPER = '#121110'
const INK = '#edebe5'
const SOFT = '#a09c92'
const LINE = '#48453f'

// ponytail: police système par défaut de next/og — pas de Space Grotesk ici,
// ça demanderait d'embarquer le .woff et de le lire à chaque build.
export default function OpengraphImage() {
  const pill = { display: 'flex', padding: '10px 22px', borderRadius: 2, border: `1px solid ${LINE}` }
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: PAPER,
          padding: 72,
          color: INK,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <Mark size={48} ink={INK} />
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -2 }}>Obskura</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ fontSize: 84, fontWeight: 600, lineHeight: 1.05 }}>Un prompt. Huit visions.</div>
          <div style={{ fontSize: 34, color: SOFT, lineHeight: 1.35 }}>
            Comparez deux modèles d’image en parallèle, avec vos clés API.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 26, color: SOFT }}>
          <div style={pill}>nano-banana-3 · 2.1 · 2</div>
          <div style={pill}>gpt-image-2 · 2.5 · 2.6</div>
          <div style={pill}>open source · sans compte</div>
        </div>
      </div>
    ),
    size,
  )
}

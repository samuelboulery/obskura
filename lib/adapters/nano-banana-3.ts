import { buildGeminiImagePayload, makeGeminiImageAdapter, type GeminiImagePayload } from './gemini-image'
import type { GenerationRequest } from '@/lib/types'

export function buildNanoBanana3Payload(request: GenerationRequest): GeminiImagePayload {
  return buildGeminiImagePayload('nano-banana-3', request)
}

export const nanoBanana3Adapter = makeGeminiImageAdapter('nano-banana-3')

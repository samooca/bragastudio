// Manifesto tipado. SOMENTE estados com arquivo real existem aqui.
// Estados sem asset estão em MISSING e documentados em ASSET_GAP_REPORT.md.
export type PortraitState = 'neutral' | 'crossEyed'

const base = import.meta.env.BASE_URL + 'assets/portrait/'
export const MANIFEST: Record<PortraitState, string> = {
  neutral: base + 'base/neutral.webp',
  crossEyed: base + 'expressions/cross-eyed.webp',
}
export const ESSENTIAL: PortraitState[] = ['neutral']
export const MISSING = [
  'half-closed','closed','gaze x16','blink','smile','laugh','surprise','anger','suspicion','sadness','disgust','fear','pain',
  'sarcastic-smile','wink-left','wink-right','tongue-out','yawn','dizzy','sleepy','irritated','discomfort',
] as const

import type { PortraitState } from './manifest'

// Prioridades (maior vence). Só mapeamos o que existe como asset.
export type Source = 'drag' | 'click' | 'cta' | 'hover' | 'idle'
const PRIORITY: Source[] = ['drag', 'click', 'cta', 'hover', 'idle']
const AVAILABLE: Partial<Record<Source, PortraitState>> = {
  drag: 'crossEyed',   // puxar o rosto -> expressão de desconforto/espanto (única disponível)
  click: 'crossEyed',
  hover: 'crossEyed',  // só a zona do nariz
}

export class PortraitStateMachine {
  private active = new Map<Source, PortraitState>()
  private timers = new Set<number>()
  state: PortraitState = 'neutral'
  constructor(private onChange: (s: PortraitState) => void) {}

  request(src: Source, ms?: number) {
    const st = AVAILABLE[src]
    if (!st) return                       // sem asset: mantém estado válido atual
    this.active.set(src, st)
    this.resolve()
    if (ms) { const t = window.setTimeout(() => { this.timers.delete(t); this.release(src) }, ms); this.timers.add(t) }
  }
  release(src: Source) { this.active.delete(src); this.resolve() }
  private resolve() {
    let next: PortraitState = 'neutral'
    for (const p of PRIORITY) { const s = this.active.get(p); if (s) { next = s; break } }
    if (next !== this.state) { this.state = next; this.onChange(next) }
  }
  dispose() { this.timers.forEach(clearTimeout); this.timers.clear(); this.active.clear() }
}

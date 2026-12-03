// Zonas normalizadas (0..1) medidas sobre neutral.webp (1254x1254).
export type Zone = 'hair'|'forehead'|'eyeL'|'eyeR'|'nose'|'cheekL'|'cheekR'|'mouth'|'chin'
export const ZONES: Record<Zone, [number, number, number, number]> = { // x0,y0,x1,y1
  hair:[.15,0,.85,.30], forehead:[.30,.30,.72,.44], eyeL:[.27,.44,.50,.60], eyeR:[.52,.44,.78,.60],
  nose:[.44,.58,.64,.70], cheekL:[.30,.60,.44,.78], cheekR:[.64,.60,.78,.78], mouth:[.42,.72,.66,.82], chin:[.40,.82,.68,1],
}
export function zoneAt(u: number, v: number): Zone | null {
  for (const [k, [a,b,c,d]] of Object.entries(ZONES) as [Zone, number[]][]) if (u>=a&&u<=c&&v>=b&&v<=d) return k
  return null
}
// Hit test sensível ao alpha: lê o canal alpha da imagem num canvas 2D offscreen.
export class AlphaMask {
  private data?: Uint8ClampedArray; private w = 0
  async load(src: string) {
    const img = new Image(); img.src = src; await img.decode()
    const c = document.createElement('canvas'); c.width = c.height = 256
    const ctx = c.getContext('2d')!; ctx.drawImage(img, 0, 0, 256, 256)
    this.data = ctx.getImageData(0, 0, 256, 256).data; this.w = 256
  }
  hit(u: number, v: number) {
    if (!this.data || u<0||v<0||u>1||v>1) return false
    return this.data[((Math.floor(v*(this.w-1)))*this.w + Math.floor(u*(this.w-1)))*4+3] > 40
  }
}

import { MANIFEST, type PortraitState } from './manifest'

const N = 14                    // grade N x N células
const DT = 1 / 240              // passo fixo da simulação
const K = 90, DAMP = 9.5        // mola e amortecimento
const MAX_DISP = 0.16           // deslocamento máximo (clip-space/2 ~ fração da imagem)
const MIN_SPACING = 0.35        // espaçamento mínimo entre vértices vizinhos (fração do repouso)

const VS = `attribute vec2 a_pos;attribute vec2 a_uv;varying vec2 v_uv;
void main(){v_uv=a_uv;gl_Position=vec4(a_pos,0.,1.);}`
const FS = `precision mediump float;varying vec2 v_uv;uniform sampler2D u_a;uniform sampler2D u_b;uniform float u_mix;
void main(){gl_FragColor=mix(texture2D(u_a,v_uv),texture2D(u_b,v_uv),u_mix);}`  // texturas pré-multiplicadas

export class PortraitEngine {
  private gl: WebGLRenderingContext
  private prog: WebGLProgram
  private posBuf: WebGLBuffer
  private uvBuf: WebGLBuffer
  private idxBuf: WebGLBuffer
  private idxCount = 0
  private tex: Partial<Record<PortraitState, WebGLTexture>> = {}
  private cur: PortraitState = 'neutral'
  private prev: PortraitState = 'neutral'
  private mix = 1
  private rest = new Float32Array((N+1)*(N+1)*2)
  private pos = new Float32Array((N+1)*(N+1)*2)
  private vel = new Float32Array((N+1)*(N+1)*2)
  private uv = new Float32Array((N+1)*(N+1)*2)
  private pull?: { x: number; y: number; dx: number; dy: number }
  private raf = 0; private last = 0; private acc = 0
  private running = false
  private disposed = false
  private ro: ResizeObserver
  private loading = new Set<PortraitState>()

  constructor(private canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true })
    if (!gl) throw new Error('webgl-unavailable')
    this.gl = gl
    this.prog = this.link(VS, FS)
    for (let j=0;j<=N;j++) for (let i=0;i<=N;i++) {
      const k=(j*(N+1)+i)*2, u=i/N, v=j/N
      this.rest[k]=u*2-1; this.rest[k+1]=1-v*2; this.uv[k]=u; this.uv[k+1]=v
    }
    this.pos.set(this.rest)
    const idx: number[] = []
    for (let j=0;j<N;j++) for (let i=0;i<N;i++) { const a=j*(N+1)+i,b=a+1,c=a+N+1,d=c+1; idx.push(a,b,c,b,d,c) }
    this.idxCount = idx.length
    this.posBuf = gl.createBuffer()!; this.uvBuf = gl.createBuffer()!; this.idxBuf = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, this.uvBuf); gl.bufferData(gl.ARRAY_BUFFER, this.uv, gl.STATIC_DRAW)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.idxBuf); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW)
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(canvas)
    this.resize()
  }

  private link(vs: string, fs: string) {
    const gl = this.gl
    const mk = (t: number, s: string) => { const sh = gl.createShader(t)!; gl.shaderSource(sh, s); gl.compileShader(sh); return sh }
    const p = gl.createProgram()!; gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs))
    gl.linkProgram(p); return p
  }
  private resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)   // limite de DPR p/ mobile
    const w = Math.round(this.canvas.clientWidth * dpr), h = Math.round(this.canvas.clientHeight * dpr)
    if (w && (this.canvas.width !== w || this.canvas.height !== h)) { this.canvas.width = w; this.canvas.height = h }
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height)
  }

  async loadState(s: PortraitState) {
    if (this.tex[s] || this.loading.has(s) || this.disposed) return
    this.loading.add(s)
    const img = new Image(); img.src = MANIFEST[s]
    try { await img.decode() } catch { this.loading.delete(s); return }
    if (this.disposed) return
    const gl = this.gl, t = gl.createTexture()!
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    this.tex[s] = t; this.loading.delete(s); this.kick()
  }

  setState(s: PortraitState) {
    if (s === this.cur) return
    if (!this.tex[s]) { void this.loadState(s); return }   // só troca quando o asset está carregado
    this.prev = this.cur; this.cur = s; this.mix = 0; this.kick()
  }

  // u,v em 0..1 sobre a imagem; dx,dy deslocamento alvo em fração da imagem
  setPull(u: number, v: number, dx: number, dy: number) {
    this.pull = { x: u*2-1, y: 1-v*2, dx: dx*2, dy: -dy*2 }; this.kick()
  }
  releasePull() { this.pull = undefined; this.kick() }
  impulse(u: number, v: number, strength = 1) {
    const cx = u*2-1, cy = 1-v*2
    for (let i=0;i<this.pos.length;i+=2) {
      const d2 = (this.rest[i]-cx)**2 + (this.rest[i+1]-cy)**2, w = Math.exp(-d2/0.08)
      this.vel[i] += (Math.random()-.5) * 3 * strength * w; this.vel[i+1] += (Math.random()-.5) * 3 * strength * w
    }
    this.kick()
  }
  get pullAmount() { return this.pull ? Math.hypot(this.pull.dx, this.pull.dy) : 0 }

  private step() {
    const sigma2 = 0.12
    for (let i=0;i<this.pos.length;i+=2) {
      let tx = this.rest[i], ty = this.rest[i+1]
      if (this.pull) {
        const d2 = (this.rest[i]-this.pull.x)**2 + (this.rest[i+1]-this.pull.y)**2, w = Math.exp(-d2/sigma2)
        tx += this.pull.dx * w; ty += this.pull.dy * w
      }
      for (let a=0;a<2;a++) {
        const k=i+a, tgt = a? ty: tx
        const f = K*(tgt - this.pos[k]) - DAMP*this.vel[k]
        this.vel[k] += f*DT; this.pos[k] += this.vel[k]*DT
        const off = this.pos[k]-this.rest[k]                       // clamp de amplitude
        if (off > MAX_DISP) { this.pos[k]=this.rest[k]+MAX_DISP; this.vel[k]=0 }
        else if (off < -MAX_DISP) { this.pos[k]=this.rest[k]-MAX_DISP; this.vel[k]=0 }
      }
    }
    // desemaranhamento: mantém espaçamento mínimo entre vizinhos horizontais e verticais
    const rs = 2/N*MIN_SPACING
    for (let j=0;j<=N;j++) for (let i=0;i<=N;i++) {
      const k=(j*(N+1)+i)*2
      if (i<N) { const m=k+2, gap=this.pos[m]-this.pos[k]; if (gap<rs){const c=(rs-gap)/2;this.pos[k]-=c;this.pos[m]+=c} }
      if (j<N) { const m=k+(N+1)*2, gap=this.pos[k+1]-this.pos[m+1]; if (gap<rs){const c=(rs-gap)/2;this.pos[k+1]+=c;this.pos[m+1]-=c} }
    }
  }

  private settled() {
    if (this.pull || this.mix < 1) return false
    for (let i=0;i<this.pos.length;i++) if (Math.abs(this.pos[i]-this.rest[i])>1e-4 || Math.abs(this.vel[i])>1e-3) return false
    return true
  }

  private draw() {
    const gl = this.gl, A = this.tex[this.prev] ?? this.tex.neutral, B = this.tex[this.cur] ?? this.tex.neutral
    if (!A || !B) return
    gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(this.prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, this.posBuf); gl.bufferData(gl.ARRAY_BUFFER, this.pos, gl.DYNAMIC_DRAW)
    const ap = gl.getAttribLocation(this.prog,'a_pos'); gl.enableVertexAttribArray(ap); gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0)
    gl.bindBuffer(gl.ARRAY_BUFFER, this.uvBuf)
    const au = gl.getAttribLocation(this.prog,'a_uv'); gl.enableVertexAttribArray(au); gl.vertexAttribPointer(au,2,gl.FLOAT,false,0,0)
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A); gl.uniform1i(gl.getUniformLocation(this.prog,'u_a'),0)
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B); gl.uniform1i(gl.getUniformLocation(this.prog,'u_b'),1)
    gl.uniform1f(gl.getUniformLocation(this.prog,'u_mix'), this.mix)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.idxBuf); gl.drawElements(gl.TRIANGLES, this.idxCount, gl.UNSIGNED_SHORT, 0)
  }

  private frame = (t: number) => {
    if (this.disposed || !this.running) return
    const dt = Math.min((t - this.last)/1000, 0.05); this.last = t; this.acc += dt
    while (this.acc >= DT) { this.step(); this.acc -= DT }
    if (this.mix < 1) this.mix = Math.min(1, this.mix + dt/0.07)   // transição <= 70ms
    this.draw()
    if (this.settled()) { this.running = false; return }            // sem loop quando em repouso
    this.raf = requestAnimationFrame(this.frame)
  }
  private visible = true
  private kick() {
    if (this.running || !this.visible || this.disposed) return
    this.running = true; this.last = performance.now(); this.raf = requestAnimationFrame(this.frame)
  }
  setVisible(v: boolean) { this.visible = v; if (!v) { this.running = false; cancelAnimationFrame(this.raf) } else this.kick() }
  redraw() { this.draw() }

  dispose() {
    this.disposed = true; this.running = false; cancelAnimationFrame(this.raf); this.ro.disconnect()
    const gl = this.gl
    Object.values(this.tex).forEach(t => t && gl.deleteTexture(t))
    gl.deleteBuffer(this.posBuf); gl.deleteBuffer(this.uvBuf); gl.deleteBuffer(this.idxBuf); gl.deleteProgram(this.prog)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}

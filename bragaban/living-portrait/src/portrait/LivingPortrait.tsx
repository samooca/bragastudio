import { useEffect, useRef, useState } from 'react'
import { PortraitEngine } from './PortraitEngine'
import { PortraitStateMachine } from './stateMachine'
import { AlphaMask, zoneAt, type Zone } from './zones'
import { MANIFEST } from './manifest'
import { PortraitFallback } from './PortraitFallback'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function LivingPortrait({ className = '' }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [fallback, setFallback] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = wrap.current!, cv = canvas.current!
    if (reduced()) { setFallback(true); return }
    let engine: PortraitEngine
    try { engine = new PortraitEngine(cv) } catch { setFallback(true); return }
    const sm = new PortraitStateMachine(s => engine.setState(s))
    const mask = new AlphaMask(); void mask.load(MANIFEST.neutral)
    engine.loadState('neutral').then(() => setReady(true))
    const idle = (window as any).requestIdleCallback ?? ((f: () => void) => setTimeout(f, 800))
    idle(() => engine.loadState('crossEyed'))        // carregamento progressivo

    const uvOf = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return { u: (e.clientX-r.left)/r.width, v: (e.clientY-r.top)/r.height } }
    let dragId = -1, start = { u: 0, v: 0 }, hoverTimer = 0, hoverZone: Zone | null = null

    const onDown = (e: PointerEvent) => {
      const { u, v } = uvOf(e); if (!mask.hit(u, v)) return          // alpha-aware
      dragId = e.pointerId; start = { u, v }; cv.setPointerCapture(e.pointerId)
      clearTimeout(hoverTimer); hoverZone = null; sm.release('hover')   // hover nunca compete com o arrasto
      const z = zoneAt(u, v)
      if (z === 'nose' || z === 'cheekL' || z === 'cheekR') sm.request('click', 900)  // surpresa/confusão -> única expressão disponível
      engine.impulse(u, v, 0.6)
    }
    const onMove = (e: PointerEvent) => {
      const { u, v } = uvOf(e)
      if (e.pointerId === dragId) {
        const dx = (u-start.u)*0.5, dy = (v-start.v)*0.5            // puxão suave (fração da imagem)
        engine.setPull(start.u, start.v, dx, dy)
        if (engine.pullAmount > 0.12) sm.request('drag')
        return
      }
      if (e.pointerType !== 'mouse' || dragId !== -1) return
      const z = mask.hit(u, v) ? zoneAt(u, v) : null
      if (z !== hoverZone) {
        hoverZone = z; clearTimeout(hoverTimer); sm.release('hover')
        if (z === 'nose') hoverTimer = window.setTimeout(() => sm.request('hover'), 80)   // intenção ~80ms
      }
    }
    const endDrag = (e: PointerEvent) => {
      if (e.pointerId !== dragId) return
      dragId = -1; engine.releasePull(); if (cv.hasPointerCapture(e.pointerId)) cv.releasePointerCapture(e.pointerId)
      sm.release('drag')
    }
    const onLeave = () => { hoverZone = null; clearTimeout(hoverTimer); sm.release('hover') }
    cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove)
    cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', endDrag)
    cv.addEventListener('lostpointercapture', endDrag); cv.addEventListener('pointerleave', onLeave)

    // inclinação suave da cabeça em direção ao cursor (transform leve, sem estado React)
    let raf = 0, tx = 0, ty = 0
    const onWin = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = Math.max(-1, Math.min(1, (e.clientX-(r.left+r.width/2))/window.innerWidth*2))
      ty = Math.max(-1, Math.min(1, (e.clientY-(r.top+r.height/2))/window.innerHeight*2))
      if (!raf) raf = requestAnimationFrame(() => { raf = 0
        el.style.transform = `perspective(900px) rotateY(${tx*5}deg) rotateX(${-ty*4}deg) translate(${tx*8}px,${ty*6}px)` })
    }
    window.addEventListener('pointermove', onWin, { passive: true })

    const io = new IntersectionObserver(([en]) => engine.setVisible(en.isIntersecting))   // pausa fora da tela
    io.observe(el)

    return () => {
      cv.removeEventListener('pointerdown', onDown); cv.removeEventListener('pointermove', onMove)
      cv.removeEventListener('pointerup', endDrag); cv.removeEventListener('pointercancel', endDrag)
      cv.removeEventListener('lostpointercapture', endDrag); cv.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointermove', onWin); cancelAnimationFrame(raf); clearTimeout(hoverTimer)
      io.disconnect(); sm.dispose(); engine.dispose()
    }
  }, [])

  return (
    <div ref={wrap} className={`${className} relative will-change-transform`} style={{ aspectRatio: '1 / 1' }}>
      {fallback
        ? <PortraitFallback />
        : <>
            {!ready && <PortraitFallback />}
            <canvas ref={canvas} role="img" aria-label="Braga, o personagem da BragaBan. Passe o cursor ou toque para interagir."
              className={`w-full h-full ${ready ? '' : 'absolute inset-0 opacity-0 pointer-events-none'}`} style={{ touchAction: 'pan-y' }} />
          </>}
    </div>
  )
}

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
export type Project = { n: string; cat: string; title: string; desc: string }
export function StickyProjectCard({ p, i, total }: { p: Project; i: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, i === total-1 ? 1 : 0.92])
  return (
    <div ref={ref} className="h-[110svh]">
      <motion.article style={{ scale, top: `calc(4rem + ${i*14}px)` }} className="sticky h-[78svh] border border-[var(--border)] bg-[var(--surface)] origin-top grid md:grid-cols-[40fr_60fr]">
        <div className="p-6 md:p-10 flex flex-col justify-between">
          <div><span className="label text-[var(--accent)]">{p.n} — {p.cat}</span>
            <h3 className="text-[clamp(2rem,4.5vw,4.5rem)] mt-4">{p.title}</h3></div>
          <p className="m-0 text-[var(--muted)] max-w-sm">{p.desc}</p>
        </div>
        <div className="bg-[var(--background)] border-t md:border-t-0 md:border-l border-[var(--border)] flex items-center justify-center p-6">
          <span className="label text-[var(--muted)] text-center">Placeholder de desenvolvimento<br/>imagens reais do projeto a inserir</span>
        </div>
      </motion.article>
    </div>
  )
}

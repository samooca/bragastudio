import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
// Sem assets de portfólio reais fornecidos: tiles identificados como PLACEHOLDER de desenvolvimento.
const cats = ['Imagens com IA','Vídeos comerciais','Renders de produto','Identidade visual','Embalagens','Sites interativos','Impressão em grande formato','Comunicação visual']
function Row({ x }: { x: any }) {
  const items = [...cats, ...cats]
  return (
    <motion.div style={{ x }} className="flex gap-2 w-max will-change-transform">
      {items.map((c, i) => (
        <div key={i} className="w-[260px] h-[170px] md:w-[420px] md:h-[270px] rounded-md border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-col justify-between">
          <span className="label text-[var(--muted)]">Placeholder — trabalho a inserir</span>
          <span className="font-extrabold text-xl md:text-3xl uppercase leading-none">{c}</span>
        </div>
      ))}
    </motion.div>
  )
}
export function MarqueeSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const a = useTransform(scrollYProgress, [0,1], ['0%','-35%'])
  const b = useTransform(scrollYProgress, [0,1], ['-35%','0%'])
  return <section ref={ref} aria-label="Trabalhos selecionados" className="py-16 md:py-28 flex flex-col gap-2 overflow-hidden"><Row x={a}/><Row x={b}/></section>
}

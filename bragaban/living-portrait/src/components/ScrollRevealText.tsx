import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
function Word({ w, p, s, e }: { w: string; p: MotionValue<number>; s: number; e: number }) {
  const o = useTransform(p, [s, e], [0.2, 1])
  return <motion.span style={{ opacity: o }} className="inline-block mr-[.28em]">{w}</motion.span>
}
export function ScrollRevealText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return <p ref={ref} className={className} aria-label={text}>{words.map((w, i) => <Word key={i} w={w} p={scrollYProgress} s={i/words.length} e={(i+1)/words.length}/>)}</p>
}

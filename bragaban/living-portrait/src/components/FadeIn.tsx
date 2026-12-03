import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
export function FadeIn({ children, y = 20, delay = 0, className = '', inView = false }: { children: ReactNode; y?: number; delay?: number; className?: string; inView?: boolean }) {
  const p = { initial: { opacity: 0, y }, transition: { duration: .7, delay, ease: [.22,1,.36,1] as any } }
  return inView
    ? <motion.div className={className} {...p} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}>{children}</motion.div>
    : <motion.div className={className} {...p} animate={{ opacity: 1, y: 0 }}>{children}</motion.div>
}

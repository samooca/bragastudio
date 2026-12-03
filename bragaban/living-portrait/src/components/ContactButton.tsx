import type { ReactNode } from 'react'
// Link de contato: só será exibido com destino real configurado em src/config.ts
export function ContactButton({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={`inline-block bg-[var(--accent)] text-[var(--dark-text)] font-semibold uppercase tracking-wide px-7 py-4 min-h-12 hover:brightness-95 transition ${className}`}>{children}</a>
}

import { CONTACT } from '../config'
export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] px-5 md:px-10 py-8 flex flex-col md:flex-row gap-6 md:items-center justify-between label text-[var(--muted)]">
      <span className="font-black text-2xl tracking-tighter text-[var(--foreground)]">BB</span>
      <nav aria-label="Rodapé"><ul className="flex gap-6 list-none p-0 m-0">
        {[['Sobre','#sobre'],['Serviços','#servicos'],['Projetos','#projetos'],['Contato','#contato']].map(([t,h]) => <li key={h}><a href={h} className="py-2 inline-block">{t}</a></li>)}
        {CONTACT.instagram && <li><a href={`https://instagram.com/${CONTACT.instagram}`}>Instagram</a></li>}
      </ul></nav>
      <span>© {new Date().getFullYear()} BragaBan — Todos os direitos reservados.</span>
    </footer>
  )
}

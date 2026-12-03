import { FadeIn } from './FadeIn'
const links = [['SOBRE','#sobre'],['SERVIÇOS','#servicos'],['PROJETOS','#projetos'],['CONTATO','#contato']]
export function Navigation() {
  return (
    <FadeIn y={-20} className="absolute top-0 inset-x-0 z-30">
      <nav aria-label="Principal" className="flex items-center justify-between px-5 md:px-10 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <a href="#top" aria-label="BragaBan — início" className="font-black text-2xl tracking-tighter">BB</a>
        <ul className="flex gap-4 md:gap-10 m-0 p-0 list-none">
          {links.map(([t,h]) => <li key={h}><a href={h} className="font-medium text-[.7rem] md:text-sm tracking-[.12em] py-3 inline-block hover:text-[var(--accent)] transition-colors">{t}</a></li>)}
        </ul>
      </nav>
    </FadeIn>
  )
}

import { StickyProjectCard, type Project } from './StickyProjectCard'
const P: Project[] = [
  { n:'01', cat:'IA & Otimização', title:'Da tela ao grande formato', desc:'Antes e depois: aumento de resolução, remoção de artefatos e preparação de imagens para impressão em grande formato.' },
  { n:'02', cat:'Design & Audiovisual', title:'Identidade, embalagem e vídeo', desc:'Identidades visuais, embalagens, visualização de produto e vídeos comerciais.' },
  { n:'03', cat:'Web & Experiências 3D', title:'Sites que se movem', desc:'Protótipos de sites interativos, experimentos em Three.js e landing pages animadas.' },
]
export function ProjectsSection() {
  return (
    <section id="projetos" className="px-5 md:px-10 pt-24 md:pt-40">
      <h2 className="text-[clamp(3rem,11vw,10rem)] mb-10">Projetos.</h2>
      {P.map((p, i) => <StickyProjectCard key={p.n} p={p} i={i} total={P.length} />)}
    </section>
  )
}

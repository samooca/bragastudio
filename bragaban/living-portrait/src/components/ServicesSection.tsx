import { FadeIn } from './FadeIn'
const S = [
  ['01','Inteligência artificial aplicada','Criação, edição e otimização de imagens com inteligência artificial. Desenvolvimento de soluções visuais personalizadas e preparação de arquivos para aplicações profissionais.'],
  ['02','Design e criação de mídia','Identidade visual, embalagens, materiais gráficos, imagens publicitárias, renderização e conteúdo audiovisual.'],
  ['03','Web design e experiências interativas','Desenvolvimento de landing pages, sites animados, interfaces imersivas e experiências digitais com animações 3D e tecnologias modernas.'],
  ['04','Impressão e comunicação visual','Produção de banners, lonas, adesivos e materiais de comunicação visual em grandes formatos.'],
  ['05','Automação e soluções com IA','Desenvolvimento de fluxos inteligentes e automações para otimizar processos criativos, operacionais e de produção.'],
]
export function ServicesSection() {
  return (
    <section id="servicos" className="bg-[var(--light-section)] text-[var(--dark-text)] px-5 md:px-10 py-24 md:py-40">
      <h2 className="text-[clamp(3rem,11vw,10rem)] mb-16 md:mb-28">O que eu faço.</h2>
      <ol className="list-none m-0 p-0">
        {S.map(([n,t,d], i) => (
          <li key={n} className="border-t border-[var(--dark-text)]/25 py-8 md:py-12">
            <FadeIn inView className={`grid md:grid-cols-12 gap-4 md:gap-8 items-start ${i%2 ? 'md:pl-[8%]' : ''}`}>
              <span className={`md:col-span-3 font-black leading-[.8] tracking-tighter ${i===0 ? 'text-[clamp(7rem,20vw,18rem)]' : 'text-[clamp(4rem,10vw,8rem)]'}`}>{n}</span>
              <div className="md:col-span-9">
                <h3 className={`${i===0 ? 'text-[clamp(2rem,5vw,4.5rem)]' : 'text-[clamp(1.5rem,3vw,2.6rem)]'} mb-4`}>{t}</h3>
                <p className="max-w-2xl text-lg m-0 font-normal">{d}</p>
                {i===0 && <p className="mt-6 max-w-2xl border-l-4 border-[var(--dark-text)] pl-5 text-xl md:text-2xl font-medium leading-snug">
                  Uma imagem pode parecer perfeita na tela e apresentar baixa resolução, ruídos, artefatos ou problemas de definição quando impressa em grande formato. A BragaBan prepara e otimiza essas imagens para produção profissional.</p>}
              </div>
            </FadeIn>
          </li>
        ))}
        <li className="border-t border-[var(--dark-text)]/25" aria-hidden />
      </ol>
    </section>
  )
}

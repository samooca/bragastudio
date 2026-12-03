import { ScrollRevealText } from './ScrollRevealText'
import { ContactButton } from './ContactButton'
export function AboutSection() {
  return (
    <section id="sobre" className="px-5 md:px-10 py-28 md:py-44 flex flex-col items-center text-center">
      <h2 className="text-[clamp(3rem,11vw,10rem)] mb-12 md:mb-20">Sobre mim.</h2>
      <div className="max-w-3xl">
        <ScrollRevealText className="text-[clamp(1.35rem,3vw,2.4rem)] font-light leading-snug m-0"
          text="Sou designer e trabalho na interseção entre criatividade, tecnologia e inteligência artificial. Transformo ideias em experiências visuais, desenvolvo projetos digitais e preparo imagens para que tenham qualidade tanto nas telas quanto no mundo físico." />
        <p className="mt-8 text-[var(--muted)] text-lg md:text-xl">A BragaBan conecta design, inteligência artificial e produção gráfica para criar soluções que vão além do convencional.</p>
        <div className="mt-12"><ContactButton href="#servicos">Conheça meu trabalho</ContactButton></div>
      </div>
    </section>
  )
}

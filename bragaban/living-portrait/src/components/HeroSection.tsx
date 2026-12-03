import { LivingPortrait } from '../portrait/LivingPortrait'
import { FadeIn } from './FadeIn'
import { ContactButton } from './ContactButton'
import { Navigation } from './Navigation'
import { contactHref } from '../config'
export function HeroSection() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[560px] overflow-hidden flex items-center justify-center">
      <Navigation />
      <FadeIn y={40} delay={.15} className="absolute inset-x-0 top-[17svh] md:top-[13svh] z-10 px-[2vw] pointer-events-none">
        <h1 className="text-[clamp(3.6rem,14vw,15rem)] md:text-[9.4vw] md:whitespace-nowrap text-center text-[var(--foreground)]">
          Olá,<br className="md:hidden" /> eu sou<br className="md:hidden" /> Braga.
        </h1>
      </FadeIn>
      <FadeIn y={30} delay={.35} className="relative z-20 mt-[10svh] md:mt-[16svh]">
        <LivingPortrait className="w-[min(88vw,60svh)] md:w-[clamp(440px,66vh,46vw)] max-w-[88vw]" />
      </FadeIn>
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col md:flex-row items-start md:items-end justify-between gap-4 px-5 md:px-10 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <FadeIn delay={.45}><p className="label max-w-[22rem] leading-snug m-0 text-[var(--muted)]">Design, inteligência artificial e experiências digitais.</p></FadeIn>
        <FadeIn delay={.6}><ContactButton href={contactHref}>Vamos criar?</ContactButton></FadeIn>
      </div>
    </section>
  )
}

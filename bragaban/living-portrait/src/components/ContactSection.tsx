import { ContactButton } from './ContactButton'
import { FadeIn } from './FadeIn'
import { CONTACT, contactHref } from '../config'
export function ContactSection() {
  return (
    <section id="contato" className="px-5 md:px-10 py-28 md:py-48">
      <FadeIn inView y={40}><h2 className="text-[clamp(2.8rem,10vw,9.5rem)] max-w-[14ch]">Vamos criar algo diferente?</h2></FadeIn>
      <p className="mt-10 max-w-xl text-xl md:text-2xl font-light">Tem uma ideia, uma imagem que precisa de melhorias ou um projeto que merece sair do convencional? Vamos conversar.</p>
      <div className="mt-10"><ContactButton href={contactHref}>Entrar em contato</ContactButton></div>
      <ul className="mt-10 list-none p-0 flex flex-wrap gap-x-8 gap-y-2 label text-[var(--muted)]">
        {CONTACT.email && <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>}
        {CONTACT.whatsapp && <li><a href={`https://wa.me/${CONTACT.whatsapp}`}>WhatsApp</a></li>}
        {CONTACT.instagram && <li><a href={`https://instagram.com/${CONTACT.instagram}`}>Instagram</a></li>}
      </ul>
    </section>
  )
}

// Dados de contato VERIFICADOS. Deixe vazio até serem informados — nada é inventado.
export const CONTACT = { email: '', whatsapp: '', instagram: '' }
export const contactHref = CONTACT.email ? `mailto:${CONTACT.email}` : CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}` : '#contato'

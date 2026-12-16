import { site } from '../content/site'

/** Props para cualquier link que abre otra pestaña. */
export const externalLinkProps = { target: '_blank', rel: 'noopener noreferrer' } as const

export const whatsappLink = (text: string = site.whatsapp.defaultMessage) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`

import { SECTION_IDS, type SectionId } from './sections'

const PLACEHOLDER_WHATSAPP = '5491100000000'
const configuredWhatsapp = import.meta.env.VITE_WHATSAPP_NUMBER
/** Sin número configurado, WhatsApp funciona en modo demo (landing de portfolio). */
export const isWhatsappDemo = !configuredWhatsapp

export const site = {
  brand: 'Llave en Mano',
  /** Logotipo: nombre en dos tonos + descriptor chico debajo. */
  logo: { lead: 'Llave en', accent: 'Mano', descriptor: 'Mudanzas' },
  product: 'Mudanza Llave en Mano',
  foundedYear: 2014,
  hours: 'Lunes a sábados de 8 a 20 h',
  whatsapp: {
    number: configuredWhatsapp || PLACEHOLDER_WHATSAPP,
    defaultMessage: '¡Hola! Quiero pedir un presupuesto para la Mudanza Llave en Mano.',
    questionMessage: '¡Hola! Tengo una consulta sobre la Mudanza Llave en Mano.',
    demoNotice:
      'Demo de portfolio: en la versión real se abre WhatsApp con el mensaje listo para enviar.',
  },
  disclaimer:
    'Llave en Mano es una marca ficticia: este sitio es un proyecto demostrativo de portfolio.',
} as const

export const demoCopy = { close: 'Cerrar aviso' } as const

export const CURRENT_YEAR = new Date().getFullYear()
export const YEARS_ACTIVE = CURRENT_YEAR - site.foundedYear

export const cta = {
  primary: 'Pedí tu presupuesto',
  short: 'Presupuesto',
  whatsapp: 'Escribinos por WhatsApp',
  whatsappHint: '¿Dudas? Escribinos',
  reassurance: 'Gratis y sin compromiso · Respuesta en el día',
} as const

export const navLinks: { id: SectionId; label: string }[] = [
  { id: SECTION_IDS.benefits, label: 'Beneficios' },
  { id: SECTION_IDS.comparison, label: 'Comparación' },
  { id: SECTION_IDS.steps, label: 'Cómo funciona' },
  { id: SECTION_IDS.gallery, label: 'Mudanzas' },
  { id: SECTION_IDS.about, label: 'Nosotros' },
  { id: SECTION_IDS.faq, label: 'Preguntas' },
]

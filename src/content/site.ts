import { SECTION_IDS, type SectionId } from './sections'

const PLACEHOLDER_WHATSAPP = '5491100000000'
const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || PLACEHOLDER_WHATSAPP

if (import.meta.env.DEV && whatsappNumber === PLACEHOLDER_WHATSAPP) {
  console.warn('[config] VITE_WHATSAPP_NUMBER no está definido: se usa un número de ejemplo.')
}

export const site = {
  brand: 'Mudanzas Nido',
  brandShort: 'Nido',
  product: 'Mudanza Llave en Mano',
  foundedYear: 2014,
  hours: 'Lunes a sábados de 8 a 20 h',
  whatsapp: {
    number: whatsappNumber,
    defaultMessage: 'Hola Nido! Quiero pedir un presupuesto para la Mudanza Llave en Mano.',
    questionMessage: 'Hola Nido! Tengo una consulta sobre la Mudanza Llave en Mano.',
  },
  disclaimer:
    'Mudanzas Nido es una marca ficticia: este sitio es un proyecto demostrativo de portfolio.',
} as const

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

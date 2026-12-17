// Única fuente de verdad de los ids de sección (anclas, nav, aria y capturas).
// Sin dependencias para poder importarlo también desde scripts de Node.
export const SECTION_IDS = {
  hero: 'inicio',
  benefits: 'beneficios',
  comparison: 'comparacion',
  steps: 'como-funciona',
  gallery: 'mudanzas',
  about: 'nosotros',
  faq: 'preguntas',
  contact: 'presupuesto',
} as const

export type SectionKey = keyof typeof SECTION_IDS
export type SectionId = (typeof SECTION_IDS)[SectionKey]

export const anchor = (id: SectionId) => `#${id}`
export const titleId = (id: SectionId) => `${id}-title`

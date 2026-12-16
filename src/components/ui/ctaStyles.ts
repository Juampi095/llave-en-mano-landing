import { cn } from '../../lib/cn'

const sizes = {
  sm: 'px-4 py-2.5 text-sm',
  md: 'px-6 py-3.5 text-base',
  lg: 'px-7 py-4 text-lg',
} as const

export type CtaSize = keyof typeof sizes

/** Estilo del botón de acción (terracota). Compartido por links y botones de formulario. */
export const ctaClassName = (size: CtaSize = 'md', className?: string) =>
  cn(
    'group bg-cta font-display shadow-cta/30 hover:bg-cta-hover hover:shadow-cta/30 inline-flex items-center justify-center gap-2 rounded-full font-semibold text-white shadow-lg transition-colors duration-200 hover:shadow-xl disabled:cursor-wait disabled:opacity-80',
    sizes[size],
    className,
  )

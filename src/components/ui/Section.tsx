import type { ReactNode } from 'react'
import { titleId, type SectionId } from '../../content/sections'
import { cn } from '../../lib/cn'

const tones = {
  cream: '',
  sand: 'bg-cream-200',
  white: 'bg-white',
  navy: 'bg-navy text-cream',
} as const

export type SectionTone = keyof typeof tones

/** Bloque de página: id de ancla, título accesible, fondo y ritmo vertical comunes. */
export function Section({
  id,
  tone = 'cream',
  className,
  children,
}: {
  id: SectionId
  tone?: SectionTone
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={titleId(id)}
      className={cn('relative py-20 md:py-28', tones[tone], className)}
    >
      {children}
    </section>
  )
}

const widths = { prose: 'max-w-3xl', medium: 'max-w-4xl', wide: 'max-w-6xl' } as const

export function Container({
  size = 'wide',
  className,
  children,
}: {
  size?: keyof typeof widths
  className?: string
  children: ReactNode
}) {
  return <div className={cn('relative mx-auto px-5', widths[size], className)}>{children}</div>
}

import { ArrowRight } from 'lucide-react'
import { m } from 'motion/react'
import type { ReactNode } from 'react'
import { anchor, SECTION_IDS } from '../../content/sections'
import { cta } from '../../content/site'
import { pressable } from '../../lib/motion'
import { ctaClassName, type CtaSize } from './ctaStyles'

/** Link de acción principal: por defecto lleva al formulario de presupuesto. */
export function CtaLink({
  children = cta.primary,
  href = anchor(SECTION_IDS.contact),
  size = 'md',
  className,
}: {
  children?: ReactNode
  href?: string
  size?: CtaSize
  className?: string
}) {
  return (
    <m.a href={href} {...pressable} className={ctaClassName(size, className)}>
      {children}
      <ArrowRight
        aria-hidden
        className="size-[1.1em] transition-transform duration-200 group-hover:translate-x-1"
      />
    </m.a>
  )
}

import { m } from 'motion/react'
import type { ReactNode } from 'react'
import { fadeUp, inViewProps } from '../../lib/motion'

/** Aparece con fade + desplazamiento al entrar en pantalla. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div variants={fadeUp} {...inViewProps} className={className}>
      {children}
    </m.div>
  )
}

import { m } from 'motion/react'
import { fadeUp, inViewProps } from './variants'
import type { ReactNode } from 'react'

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div variants={fadeUp} {...inViewProps} className={className}>
      {children}
    </m.div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  light = false,
}: {
  eyebrow: string
  title: string
  lead?: string
  id: string
  light?: boolean
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p
        className={`text-sm font-semibold tracking-widest uppercase ${light ? 'text-kraft' : 'text-kraft-600'}`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-3 text-3xl font-bold sm:text-4xl ${light ? 'text-cream' : 'text-navy'}`}
      >
        {title}
      </h2>
      {lead && <p className={`mt-4 text-lg ${light ? 'text-cream/80' : 'text-ink/75'}`}>{lead}</p>}
    </Reveal>
  )
}

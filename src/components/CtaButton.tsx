import { ArrowRight } from 'lucide-react'
import { m } from 'motion/react'
import type { ReactNode } from 'react'
import { CONTACT_ANCHOR } from '../lib/config'

const sizes = {
  sm: 'px-4 py-2.5 text-sm',
  md: 'px-6 py-3.5 text-base',
  lg: 'px-7 py-4 text-lg',
}

export function CtaButton({
  children = 'Pedí tu presupuesto',
  href = CONTACT_ANCHOR,
  size = 'md',
  className = '',
}: {
  children?: ReactNode
  href?: string
  size?: keyof typeof sizes
  className?: string
}) {
  return (
    <m.a
      href={href}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={`group bg-cta font-display shadow-cta/30 hover:bg-cta-hover hover:shadow-cta/30 inline-flex items-center justify-center gap-2 rounded-full font-semibold text-white shadow-lg transition-colors duration-200 hover:shadow-xl ${sizes[size]} ${className}`}
    >
      {children}
      <ArrowRight
        aria-hidden
        className="size-[1.1em] transition-transform duration-200 group-hover:translate-x-1"
      />
    </m.a>
  )
}

import type { Transition, Variants } from 'motion/react'

// Regla de la landing: las animaciones acompañan, no demoran.
// Ninguna entrada supera 0,45 s y las cascadas usan pasos cortos.
export const EASE_OUT = [0.22, 1, 0.36, 1] as const
export const DURATION = { fast: 0.2, base: 0.45 } as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE_OUT } },
}

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

export const inViewProps = {
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, amount: 0.15 },
} as const

export const pressable = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.97 },
  transition: { type: 'spring', stiffness: 500, damping: 30 } satisfies Transition,
} as const

/** Flotación suave e infinita para elementos decorativos. */
export const float = (offset: number, duration: number) => ({
  animate: { y: [0, offset, 0] },
  transition: { duration, repeat: Infinity, ease: 'easeInOut' } satisfies Transition,
})

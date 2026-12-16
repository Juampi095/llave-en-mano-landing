import { m } from 'motion/react'
import { Counter } from './Counter'
import { fadeUp, inViewProps, stagger } from './variants'

const stats = [
  { to: 500, prefix: '+', suffix: '', label: 'mudanzas realizadas' },
  { to: 98, prefix: '', suffix: '%', label: 'clientes satisfechos' },
  { to: 12, prefix: '', suffix: '', label: 'años mudando familias' },
  { to: 0, prefix: '', suffix: '', label: 'cajas que embalás vos' },
]

export function Stats() {
  return (
    <section aria-label="Nido en números" className="border-navy/10 bg-cream-200 border-b">
      <m.ul
        variants={stagger}
        {...inViewProps}
        className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-10 md:grid-cols-4 md:py-12"
      >
        {stats.map((s) => (
          <m.li key={s.label} variants={fadeUp} className="text-center">
            <p className="font-display text-navy text-4xl font-extrabold sm:text-5xl">
              <Counter to={s.to} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <p className="text-ink/75 mt-1 text-sm sm:text-base">{s.label}</p>
          </m.li>
        ))}
      </m.ul>
    </section>
  )
}

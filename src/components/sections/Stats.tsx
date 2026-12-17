import { m } from 'motion/react'
import { stats } from '../../content/landing'
import { fadeUp, inViewProps, stagger } from '../../lib/motion'
import { Counter } from '../ui/Counter'
import { site } from '../../content/site'

export function Stats() {
  return (
    <section
      aria-label={`${site.brand} en números`}
      className="border-navy/10 bg-cream-200 border-b"
    >
      <m.ul
        variants={stagger}
        {...inViewProps}
        className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-10 md:grid-cols-4 md:py-12"
      >
        {stats.map(({ value, prefix, suffix, label }) => (
          <m.li key={label} variants={fadeUp} className="text-center">
            <p className="font-display text-navy text-4xl font-extrabold sm:text-5xl">
              <Counter to={value} prefix={prefix} suffix={suffix} />
            </p>
            <p className="text-ink/75 mt-1 text-sm sm:text-base">{label}</p>
          </m.li>
        ))}
      </m.ul>
    </section>
  )
}

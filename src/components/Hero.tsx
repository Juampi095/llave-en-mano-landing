import { Clock, FileCheck2, ShieldCheck } from 'lucide-react'
import { m } from 'motion/react'
import { CtaButton } from './CtaButton'
import { HeroIllustration } from './HeroIllustration'
import { fadeUp, stagger } from './variants'

const trust = [
  { icon: Clock, label: 'Respuesta en el día' },
  { icon: ShieldCheck, label: 'Seguro de traslado incluido' },
  { icon: FileCheck2, label: 'Precio cerrado por escrito' },
]

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="bg-navy text-cream relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
    >
      {/* textura sutil */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(#F7F1E8_1px,transparent_1px)] [background-size:22px_22px] opacity-[0.07]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_1fr]">
        <m.div variants={stagger} initial="hidden" animate="show">
          <m.p
            variants={fadeUp}
            className="border-kraft/40 bg-kraft/10 text-kraft inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium"
          >
            <span className="bg-kraft size-2 rounded-full" aria-hidden />
            Nuevo servicio · Mudanza Llave en Mano
          </m.p>
          <m.h1
            variants={fadeUp}
            id="hero-title"
            className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Te mudás sin tocar{' '}
            <span className="relative whitespace-nowrap">
              una caja.
              <svg
                aria-hidden
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="text-kraft absolute -bottom-2 left-0 h-3 w-full"
              >
                <path
                  d="M2 9C50 3 150 1 198 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </m.h1>
          <m.p variants={fadeUp} className="text-cream/85 mt-6 max-w-xl text-lg sm:text-xl">
            Nosotros embalamos, trasladamos y armamos;{' '}
            <strong className="text-cream font-semibold">vos solo abrís la puerta.</strong>
          </m.p>
          <m.div variants={fadeUp} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <CtaButton size="lg">Pedí tu presupuesto</CtaButton>
            <a
              href="#como-funciona"
              className="text-cream/90 decoration-kraft/60 hover:text-cream inline-flex items-center justify-center rounded-full px-5 py-3 font-medium underline underline-offset-4 transition-colors"
            >
              Ver cómo funciona
            </a>
          </m.div>
          <m.ul
            variants={fadeUp}
            className="text-cream/80 mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-6"
          >
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon aria-hidden className="text-kraft size-5" />
                {label}
              </li>
            ))}
          </m.ul>
        </m.div>

        <m.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <HeroIllustration />
          <m.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="bg-cream text-ink absolute top-6 -left-2 rounded-2xl px-4 py-3 shadow-xl sm:left-0"
          >
            <p className="text-ink/70 text-xs">Presupuesto</p>
            <p className="font-display text-navy text-sm font-bold">Respondido hoy ✓</p>
          </m.div>
          <m.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="bg-cream text-ink absolute right-0 -bottom-3 rounded-2xl px-4 py-3 shadow-xl sm:right-4"
          >
            <p className="text-ink/70 text-xs">Muebles</p>
            <p className="font-display text-navy text-sm font-bold">Armados en su lugar</p>
          </m.div>
        </m.div>
      </div>
    </section>
  )
}

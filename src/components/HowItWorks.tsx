import { KeyRound, MessageSquareText, Truck } from 'lucide-react'
import { m } from 'motion/react'
import { CtaButton } from './CtaButton'
import { Reveal, SectionHeading } from './motion'
import { fadeUp, inViewProps, stagger } from './variants'

const steps = [
  {
    icon: MessageSquareText,
    title: 'Pedís tu presupuesto',
    text: 'Contanos desde dónde, hacia dónde y qué llevás. Te respondemos en el día con un precio cerrado; si hace falta, lo relevamos por videollamada.',
  },
  {
    icon: Truck,
    title: 'Embalamos y trasladamos',
    text: 'El equipo llega con todos los materiales, embala, desarma lo necesario y carga. Vos seguís con tu día.',
  },
  {
    icon: KeyRound,
    title: 'Abrís la puerta',
    text: 'Te esperamos con los muebles armados y cada caja en su ambiente. Revisás todo con tu coordinador y listo.',
  },
]

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          id="como-funciona-title"
          eyebrow="Cómo funciona"
          title="Tres pasos y estás en tu casa nueva"
        />
        <div className="relative mt-16">
          {/* línea que une los pasos en desktop */}
          <div
            aria-hidden
            className="border-kraft absolute top-8 right-[16%] left-[16%] hidden border-t-2 border-dashed md:block"
          />
          <m.ol
            variants={stagger}
            {...inViewProps}
            className="relative grid gap-12 md:grid-cols-3 md:gap-8"
          >
            {steps.map(({ icon: Icon, title, text }, i) => (
              <m.li key={title} variants={fadeUp} className="relative text-center">
                <span className="bg-navy text-cream relative mx-auto flex size-16 items-center justify-center rounded-full ring-8 ring-white">
                  <Icon aria-hidden className="size-7" />
                  <span className="bg-kraft font-display text-navy absolute -top-1 -right-1 flex size-7 items-center justify-center rounded-full text-sm font-bold">
                    {i + 1}
                  </span>
                </span>
                <h3 className="text-navy mt-6 text-xl font-bold">
                  <span className="sr-only">Paso {i + 1}: </span>
                  {title}
                </h3>
                <p className="text-ink/75 mx-auto mt-3 max-w-xs leading-relaxed">{text}</p>
              </m.li>
            ))}
          </m.ol>
        </div>
        <Reveal className="mt-14 flex flex-col items-center gap-3 text-center">
          <CtaButton size="lg">Pedí tu presupuesto</CtaButton>
          <p className="text-ink/70 text-sm">Gratis y sin compromiso · Respuesta en el día</p>
        </Reveal>
      </div>
    </section>
  )
}

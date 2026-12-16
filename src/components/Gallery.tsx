import {
  BedDouble,
  Building2,
  Briefcase,
  Home,
  Sofa,
  Star,
  Warehouse,
  type LucideIcon,
} from 'lucide-react'
import { m } from 'motion/react'
import { CtaButton } from './CtaButton'
import { Reveal, SectionHeading } from './motion'
import { fadeUp, inViewProps, stagger } from './variants'

type Move = {
  icon: LucideIcon
  type: string
  route: string
  time: string
  tone: 'navy' | 'blue' | 'kraft'
}

const moves: Move[] = [
  {
    icon: Building2,
    type: 'Depto 2 ambientes',
    route: 'Palermo → Caballito',
    time: '1 día',
    tone: 'navy',
  },
  { icon: Home, type: 'Casa 4 ambientes', route: 'Rosario → Funes', time: '1 día', tone: 'kraft' },
  {
    icon: Briefcase,
    type: 'Oficina 12 puestos',
    route: 'Microcentro → Núñez',
    time: 'Fin de semana',
    tone: 'blue',
  },
  {
    icon: BedDouble,
    type: 'Monoambiente',
    route: 'Almagro → Villa Crespo',
    time: 'Medio día',
    tone: 'blue',
  },
  {
    icon: Sofa,
    type: 'Depto 3 ambientes',
    route: 'Belgrano → Vicente López',
    time: '1 día',
    tone: 'navy',
  },
  {
    icon: Warehouse,
    type: 'Casa con quincho',
    route: 'Córdoba → CABA',
    time: '2 días',
    tone: 'kraft',
  },
]

const tones = {
  navy: 'from-navy to-navy-600 text-cream',
  blue: 'from-navy-600 to-[#2b5a86] text-cream',
  kraft: 'from-kraft to-[#c9a274] text-navy',
}

const testimonials = [
  {
    quote:
      'Me fui a trabajar con la casa embalada y a la noche ya estaba cenando en el depto nuevo, con la cama armada. No toqué una sola caja.',
    name: 'Carolina M.',
    detail: 'Palermo → Caballito',
  },
  {
    quote:
      'Con dos chicos chicos pensé que iba a ser un caos. El coordinador nos avisó cada paso por WhatsApp y el precio fue exactamente el del presupuesto.',
    name: 'Martín y Lucía',
    detail: 'Rosario → Funes',
  },
  {
    quote:
      'Mudamos la oficina un sábado y el lunes arrancamos a trabajar normal. Hasta dejaron los cables de los escritorios ordenados.',
    name: 'Federico R.',
    detail: 'Estudio contable, Núñez',
  },
]

function MoveCard({ move }: { move: Move }) {
  const Icon = move.icon
  return (
    <m.li variants={fadeUp} className="group overflow-hidden rounded-3xl bg-white shadow-sm">
      <div
        className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br ${tones[move.tone]}`}
      >
        <Icon
          aria-hidden
          strokeWidth={1.25}
          className="size-24 transition-transform duration-500 group-hover:scale-110"
        />
        {/* cajas decorativas */}
        <div aria-hidden className="absolute bottom-0 left-6 flex items-end gap-1.5">
          <span className="bg-cream/25 h-10 w-12 rounded-t-md" />
          <span className="bg-cream/35 h-14 w-14 rounded-t-md" />
          <span className="bg-cream/20 h-8 w-9 rounded-t-md" />
        </div>
        <span className="bg-cream text-navy absolute top-4 right-4 rounded-full px-3 py-1 text-xs font-semibold">
          {move.time}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-navy font-bold">{move.type}</h3>
        <p className="text-ink/70 mt-1 text-sm">{move.route}</p>
      </div>
    </m.li>
  )
}

export function Gallery() {
  return (
    <section id="mudanzas" aria-labelledby="mudanzas-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          id="mudanzas-title"
          eyebrow="Mudanzas realizadas"
          title="Casas, deptos y oficinas que ya se mudaron con Nido"
          lead="Algunas de las mudanzas llave en mano que hicimos en los últimos meses."
        />
        <m.ul
          variants={stagger}
          {...inViewProps}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {moves.map((m) => (
            <MoveCard key={m.type + m.route} move={m} />
          ))}
        </m.ul>

        <h3 className="sr-only">Testimonios</h3>
        <m.ul variants={stagger} {...inViewProps} className="mt-16 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <m.li
              key={t.name}
              variants={fadeUp}
              className="bg-navy text-cream flex flex-col rounded-3xl p-7"
            >
              <div className="text-kraft flex gap-1" aria-label="5 de 5 estrellas" role="img">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} aria-hidden className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-cream/90 mt-4 flex-1 leading-relaxed">
                “{t.quote}”
              </blockquote>
              <p className="font-display mt-6 font-semibold">{t.name}</p>
              <p className="text-cream/70 text-sm">{t.detail}</p>
            </m.li>
          ))}
        </m.ul>
        <Reveal className="mt-12 text-center">
          <CtaButton>Quiero que mi mudanza sea la próxima</CtaButton>
        </Reveal>
      </div>
    </section>
  )
}

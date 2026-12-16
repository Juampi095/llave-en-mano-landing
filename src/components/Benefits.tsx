import { Armchair, FileCheck2, Home, Package, ShieldCheck, UserRound } from 'lucide-react'
import { m } from 'motion/react'
import { CtaButton } from './CtaButton'
import { Reveal, SectionHeading } from './motion'
import { fadeUp, inViewProps, stagger } from './variants'

const benefits = [
  {
    icon: Package,
    title: 'Embalaje profesional',
    text: 'Llevamos cajas, papel, film y mantas. Embalamos todo, de la vajilla a los cuadros, y rotulamos cada caja por ambiente.',
  },
  {
    icon: Armchair,
    title: 'Desarme y armado de muebles',
    text: 'Camas, placares, mesas y escritorios: los desarmamos en tu casa actual y los dejamos armados en su lugar en la nueva.',
  },
  {
    icon: ShieldCheck,
    title: 'Seguro de traslado',
    text: 'Todo viaja asegurado de puerta a puerta. Si algo pasa, lo resolvemos nosotros, sin trámites eternos.',
  },
  {
    icon: FileCheck2,
    title: 'Precio cerrado',
    text: 'Te pasamos un presupuesto por escrito con todo incluido. El día de la mudanza no aparecen extras.',
  },
  {
    icon: UserRound,
    title: 'Un coordinador para vos',
    text: 'Una sola persona a cargo de principio a fin y un solo WhatsApp para preguntar lo que necesites.',
  },
  {
    icon: Home,
    title: 'Casa lista para vivir',
    text: 'Desembalamos en cada ambiente y nos llevamos cartones y residuos. Esa misma noche ya podés cocinar.',
  },
]

export function Benefits() {
  return (
    <section id="beneficios" aria-labelledby="beneficios-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          id="beneficios-title"
          eyebrow="Qué incluye"
          title="Todo lo que cansa de una mudanza, lo hacemos nosotros"
          lead="La Mudanza Llave en Mano es un servicio completo: un solo equipo se ocupa de cada paso, desde la primera caja hasta el último mueble armado."
        />
        <m.ul
          variants={stagger}
          {...inViewProps}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {benefits.map(({ icon: Icon, title, text }) => (
            <m.li
              key={title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="border-navy/5 hover:shadow-navy/10 rounded-3xl border bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              <span className="bg-navy text-kraft flex size-12 items-center justify-center rounded-2xl">
                <Icon aria-hidden className="size-6" />
              </span>
              <h3 className="text-navy mt-5 text-lg font-bold">{title}</h3>
              <p className="text-ink/75 mt-2 leading-relaxed">{text}</p>
            </m.li>
          ))}
        </m.ul>
        <Reveal className="mt-12 text-center">
          <CtaButton>Quiero mudarme así</CtaButton>
        </Reveal>
      </div>
    </section>
  )
}

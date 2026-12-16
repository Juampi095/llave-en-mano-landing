import { HeartHandshake, Truck, Users } from 'lucide-react'
import { m } from 'motion/react'
import { Reveal } from './motion'
import { fadeUp, inViewProps, stagger } from './variants'

const facts = [
  { icon: Users, value: '25', label: 'personas en el equipo, todas propias' },
  { icon: Truck, value: '8', label: 'camiones con caja cerrada y GPS' },
  { icon: HeartHandshake, value: '2014', label: 'el año en que hicimos la primera mudanza' },
]

export function About() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="bg-cream-200 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="text-kraft-600 text-sm font-semibold tracking-widest uppercase">
            Quiénes somos
          </p>
          <h2 id="nosotros-title" className="text-navy mt-3 text-3xl font-bold sm:text-4xl">
            Una empresa familiar que trata tus cosas como si fueran nuestras
          </h2>
          <div className="text-ink/80 mt-6 space-y-4 text-lg leading-relaxed">
            <p>
              Nido nació en 2014 con un camión y una idea simple: que mudarse no tenga que ser la
              peor semana del año. Doce años después seguimos siendo una empresa familiar, con el
              mismo cuidado en cada caja.
            </p>
            <p>
              No tercerizamos: quienes embalan, cargan y arman tus muebles son parte de nuestro
              equipo y están capacitados para hacerlo. Por eso podemos lanzar la Mudanza Llave en
              Mano y hacernos cargo de todo, de punta a punta.
            </p>
          </div>
        </Reveal>
        <m.ul variants={stagger} {...inViewProps} className="grid gap-4">
          {facts.map(({ icon: Icon, value, label }) => (
            <m.li
              key={label}
              variants={fadeUp}
              className="flex items-center gap-5 rounded-3xl bg-white p-6 shadow-sm"
            >
              <span className="bg-navy text-kraft flex size-14 shrink-0 items-center justify-center rounded-2xl">
                <Icon aria-hidden className="size-7" />
              </span>
              <p>
                <span className="font-display text-navy block text-3xl font-extrabold">
                  {value}
                </span>
                <span className="text-ink/75">{label}</span>
              </p>
            </m.li>
          ))}
        </m.ul>
      </div>
    </section>
  )
}

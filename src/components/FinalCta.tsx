import { Check } from 'lucide-react'
import { ContactForm } from './ContactForm'
import { Reveal } from './motion'

const promises = [
  'Presupuesto cerrado y por escrito, en el día',
  'Embalaje, traslado y armado en un solo servicio',
  'Seguro de traslado incluido',
  'Seña del 20% para reservar tu fecha',
]

export function FinalCta() {
  return (
    <section
      id="presupuesto"
      aria-labelledby="presupuesto-title"
      className="bg-navy text-cream relative overflow-hidden py-20 md:py-28"
    >
      <div
        aria-hidden
        className="bg-navy-600/60 pointer-events-none absolute -top-40 -right-40 size-[28rem] rounded-full blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-5 lg:grid-cols-[1fr_1.15fr]">
        <Reveal className="lg:sticky lg:top-28">
          <p className="text-kraft text-sm font-semibold tracking-widest uppercase">
            Tu próxima mudanza
          </p>
          <h2 id="presupuesto-title" className="mt-3 text-3xl font-bold sm:text-5xl">
            Tu casa nueva te espera. Del resto nos ocupamos nosotros.
          </h2>
          <p className="text-cream/80 mt-5 text-lg">
            Completá el formulario en un minuto y te mandamos tu presupuesto hoy mismo. Sin llamadas
            insistentes, sin letra chica.
          </p>
          <ul className="mt-8 space-y-3">
            {promises.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="bg-kraft text-navy mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full">
                  <Check aria-hidden className="size-4" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}

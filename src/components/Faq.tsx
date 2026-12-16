import { Plus } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useId, useState } from 'react'
import { whatsappLink } from '../lib/config'
import { CtaButton } from './CtaButton'
import { Reveal, SectionHeading } from './motion'
import { fadeUp, inViewProps, stagger } from './variants'

const faqs = [
  {
    q: '¿Qué incluye exactamente la Mudanza Llave en Mano?',
    a: 'Materiales de embalaje, embalaje de todo el contenido, desarme y armado de muebles, carga, traslado asegurado, descarga, desembalaje en cada ambiente y retiro de cartones y residuos. Vos no tenés que preparar nada.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende del volumen, la distancia y si hay escaleras o accesos complicados. Por eso armamos un presupuesto a medida, gratis y con precio cerrado por escrito: lo que figura ahí es lo que pagás.',
  },
  {
    q: '¿Con cuánta anticipación tengo que reservar?',
    a: 'Lo ideal es dos semanas antes, sobre todo a fin de mes. Si tu mudanza es urgente, escribinos igual: muchas veces tenemos lugar en pocos días.',
  },
  {
    q: '¿Qué pasa si algo se rompe?',
    a: 'Todo viaja con seguro de traslado. Si algo se daña, lo reparamos o te lo reponemos según la póliza, y lo gestiona tu coordinador, no vos.',
  },
  {
    q: '¿Tengo que estar presente durante la mudanza?',
    a: 'No hace falta. Podés dejarnos las llaves y coordinar todo por WhatsApp. Solo te pedimos que estés al final para recorrer la casa nueva con tu coordinador.',
  },
  {
    q: '¿Hacen mudanzas al interior o fuera de CABA?',
    a: 'Sí. Trabajamos en todo el AMBA y hacemos mudanzas de larga distancia a las principales ciudades del país.',
  },
  {
    q: '¿Hay cosas que no trasladan?',
    a: 'No trasladamos materiales inflamables, armas, dinero ni plantas de gran porte sin aviso previo. Joyas y documentos importantes te recomendamos llevarlos vos.',
  },
  {
    q: '¿Cómo se paga?',
    a: 'Con una seña del 20% reservás la fecha y el resto lo abonás al terminar la mudanza. Aceptamos transferencia, tarjeta de débito y crédito.',
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <m.li variants={fadeUp} className="border-navy/10 border-b">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="font-display text-navy flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold"
        >
          {q}
          <m.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.2 }}
            className="bg-cream-200 flex size-8 shrink-0 items-center justify-center rounded-full"
          >
            <Plus aria-hidden className="size-4" />
          </m.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={id}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-ink/80 pr-12 pb-5 leading-relaxed">{a}</p>
          </m.div>
        )}
      </AnimatePresence>
    </m.li>
  )
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export function Faq() {
  return (
    <section id="preguntas" aria-labelledby="preguntas-title" className="bg-white py-20 md:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading
          id="preguntas-title"
          eyebrow="Preguntas frecuentes"
          title="Lo que todos nos preguntan antes de mudarse"
        />
        <m.ul variants={stagger} {...inViewProps} className="border-navy/10 mt-12 border-t">
          {faqs.map((f) => (
            <FaqItem key={f.q} {...f} />
          ))}
        </m.ul>
        <Reveal className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-ink/75">
            ¿Te quedó otra duda?{' '}
            <a
              href={whatsappLink('Hola Nido! Tengo una consulta sobre la Mudanza Llave en Mano.')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy font-semibold underline underline-offset-4"
            >
              Preguntanos por WhatsApp
            </a>{' '}
            o pedí tu presupuesto directamente.
          </p>
          <CtaButton>Pedí tu presupuesto</CtaButton>
        </Reveal>
      </div>
    </section>
  )
}

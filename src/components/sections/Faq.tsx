import { Plus } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useId, useState } from 'react'
import { faq } from '../../content/landing'
import { SECTION_IDS } from '../../content/sections'
import { site } from '../../content/site'
import { externalLinkProps, whatsappLink } from '../../lib/links'
import { DURATION, EASE_OUT, fadeUp, inViewProps, stagger } from '../../lib/motion'
import { CtaLink } from '../ui/Cta'
import { Reveal } from '../ui/Reveal'
import { Container, Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

type FaqEntry = (typeof faq.items)[number]

function FaqItem({ q, a }: FaqEntry) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  return (
    <m.li variants={fadeUp} className="border-navy/10 border-b">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="font-display text-navy flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold"
        >
          {q}
          <m.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: DURATION.fast }}
            className="bg-cream-200 flex size-8 shrink-0 items-center justify-center rounded-full"
          >
            <Plus aria-hidden className="size-4" />
          </m.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={panelId}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <p className="text-ink/80 pr-12 pb-5 leading-relaxed">{a}</p>
          </m.div>
        )}
      </AnimatePresence>
    </m.li>
  )
}

/** Datos estructurados para que Google pueda mostrar las preguntas en resultados. */
const faqJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
})

export function Faq() {
  const id = SECTION_IDS.faq
  return (
    <Section id={id} tone="white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
      <Container size="prose">
        <SectionHeading sectionId={id} eyebrow={faq.eyebrow} title={faq.title} />
        <m.ul variants={stagger} {...inViewProps} className="border-navy/10 mt-12 border-t">
          {faq.items.map((item) => (
            <FaqItem key={item.q} {...item} />
          ))}
        </m.ul>
        <Reveal className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-ink/75">
            {faq.footerStart}{' '}
            <a
              href={whatsappLink(site.whatsapp.questionMessage)}
              {...externalLinkProps}
              className="text-navy font-semibold underline underline-offset-4"
            >
              {faq.footerLink}
            </a>{' '}
            {faq.footerEnd}
          </p>
          <CtaLink />
        </Reveal>
      </Container>
    </Section>
  )
}

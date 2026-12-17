import { Check } from 'lucide-react'
import { finalCta } from '../../content/landing'
import { isOfferActive } from '../../content/offer'
import { SECTION_IDS } from '../../content/sections'
import { Reveal } from '../ui/Reveal'
import { Container, Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { ContactForm } from './ContactForm'
import { OfferCard } from './OfferCard'

export function FinalCta() {
  const id = SECTION_IDS.contact
  return (
    <Section id={id} tone="navy" className="overflow-hidden">
      <div
        aria-hidden
        className="bg-navy-600/60 pointer-events-none absolute -top-40 -right-40 size-[28rem] rounded-full blur-3xl"
      />
      <Container className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            sectionId={id}
            eyebrow={finalCta.eyebrow}
            title={finalCta.title}
            lead={finalCta.lead}
            align="left"
            size="lg"
            onDark
          />
          <Reveal>
            <ul className="mt-8 space-y-3">
              {finalCta.promises.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="bg-kraft text-navy mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full">
                    <Check aria-hidden className="size-4" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            {isOfferActive() && <OfferCard />}
          </Reveal>
        </div>
        <Reveal>
          <ContactForm />
        </Reveal>
      </Container>
    </Section>
  )
}

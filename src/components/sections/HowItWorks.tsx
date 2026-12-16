import { m } from 'motion/react'
import { steps } from '../../content/landing'
import { SECTION_IDS } from '../../content/sections'
import { cta } from '../../content/site'
import { fadeUp, inViewProps, stagger } from '../../lib/motion'
import { CtaLink } from '../ui/Cta'
import { IconBadge } from '../ui/IconBadge'
import { Reveal } from '../ui/Reveal'
import { Container, Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function HowItWorks() {
  const id = SECTION_IDS.steps
  return (
    <Section id={id} tone="white">
      <Container>
        <SectionHeading sectionId={id} eyebrow={steps.eyebrow} title={steps.title} />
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
            {steps.items.map(({ icon, title, text }, i) => (
              <m.li key={title} variants={fadeUp} className="relative text-center">
                <IconBadge
                  icon={icon}
                  size="xl"
                  shape="circle"
                  className="mx-auto ring-8 ring-white"
                >
                  <span className="bg-kraft font-display text-navy absolute -top-1 -right-1 flex size-7 items-center justify-center rounded-full text-sm font-bold">
                    {i + 1}
                  </span>
                </IconBadge>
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
          <CtaLink size="lg" />
          <p className="text-ink/70 text-sm">{cta.reassurance}</p>
        </Reveal>
      </Container>
    </Section>
  )
}

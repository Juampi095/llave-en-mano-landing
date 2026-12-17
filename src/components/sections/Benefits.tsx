import { m } from 'motion/react'
import { benefits } from '../../content/landing'
import { SECTION_IDS } from '../../content/sections'
import { fadeUp, inViewProps, stagger } from '../../lib/motion'
import { CtaLink } from '../ui/Cta'
import { IconBadge } from '../ui/IconBadge'
import { Reveal } from '../ui/Reveal'
import { Container, Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function Benefits() {
  const id = SECTION_IDS.benefits
  return (
    <Section id={id}>
      <Container>
        <SectionHeading
          sectionId={id}
          eyebrow={benefits.eyebrow}
          title={benefits.title}
          lead={benefits.lead}
        />
        <m.ul
          variants={stagger}
          {...inViewProps}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {benefits.items.map(({ icon, title, text }) => (
            <m.li
              key={title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="border-navy/5 hover:shadow-navy/10 rounded-3xl border bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              <IconBadge icon={icon} />
              <h3 className="text-navy mt-5 text-lg font-bold">{title}</h3>
              <p className="text-ink/75 mt-2 leading-relaxed">{text}</p>
            </m.li>
          ))}
        </m.ul>
        <Reveal className="mt-12 text-center">
          <CtaLink>{benefits.cta}</CtaLink>
        </Reveal>
      </Container>
    </Section>
  )
}

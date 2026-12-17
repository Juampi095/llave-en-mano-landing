import { m } from 'motion/react'
import { about } from '../../content/landing'
import { SECTION_IDS } from '../../content/sections'
import { fadeUp, inViewProps, stagger } from '../../lib/motion'
import { IconBadge } from '../ui/IconBadge'
import { Reveal } from '../ui/Reveal'
import { Container, Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  const id = SECTION_IDS.about
  return (
    <Section id={id} tone="sand">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading sectionId={id} eyebrow={about.eyebrow} title={about.title} align="left" />
          <Reveal className="text-ink/80 mt-6 space-y-4 text-lg leading-relaxed">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
        <m.ul variants={stagger} {...inViewProps} className="grid gap-4">
          {about.facts.map(({ icon, value, label }) => (
            <m.li
              key={label}
              variants={fadeUp}
              className="flex items-center gap-5 rounded-3xl bg-white p-6 shadow-sm"
            >
              <IconBadge icon={icon} size="lg" />
              <p>
                <span className="font-display text-navy block text-3xl font-extrabold">
                  {value}
                </span>
                <span className="text-ink/75">{label}</span>
              </p>
            </m.li>
          ))}
        </m.ul>
      </Container>
    </Section>
  )
}

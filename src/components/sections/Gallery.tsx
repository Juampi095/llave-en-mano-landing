import { Star } from 'lucide-react'
import { m } from 'motion/react'
import { gallery, type Move, type MoveTone, type Testimonial } from '../../content/landing'
import { SECTION_IDS } from '../../content/sections'
import { cn } from '../../lib/cn'
import { fadeUp, inViewProps, stagger } from '../../lib/motion'
import { CtaLink } from '../ui/Cta'
import { Reveal } from '../ui/Reveal'
import { Container, Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const tones: Record<MoveTone, string> = {
  navy: 'from-navy to-navy-600 text-cream',
  blue: 'from-navy-600 to-navy-500 text-cream',
  kraft: 'from-kraft to-kraft-400 text-navy',
}

function MoveCard({ icon: Icon, type, route, time, tone }: Move) {
  return (
    <m.li variants={fadeUp} className="group overflow-hidden rounded-3xl bg-white shadow-sm">
      <div
        className={cn(
          'relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br',
          tones[tone],
        )}
      >
        <Icon
          aria-hidden
          strokeWidth={1.25}
          className="size-24 transition-transform duration-500 group-hover:scale-110"
        />
        <div aria-hidden className="absolute bottom-0 left-6 flex items-end gap-1.5">
          <span className="bg-cream/25 h-10 w-12 rounded-t-md" />
          <span className="bg-cream/35 h-14 w-14 rounded-t-md" />
          <span className="bg-cream/20 h-8 w-9 rounded-t-md" />
        </div>
        <span className="bg-cream text-navy absolute top-4 right-4 rounded-full px-3 py-1 text-xs font-semibold">
          {time}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-navy font-bold">{type}</h3>
        <p className="text-ink/70 mt-1 text-sm">{route}</p>
      </div>
    </m.li>
  )
}

function Rating({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <div className="text-kraft flex gap-1" role="img" aria-label={`${value} de ${max} estrellas`}>
      {Array.from({ length: max }, (_, i) => (
        <Star key={i} aria-hidden className={cn('size-4', i < value && 'fill-current')} />
      ))}
    </div>
  )
}

function TestimonialCard({ quote, name, detail, rating }: Testimonial) {
  return (
    <m.li variants={fadeUp} className="bg-navy text-cream flex flex-col rounded-3xl p-7">
      <Rating value={rating} />
      <blockquote className="text-cream/90 mt-4 flex-1 leading-relaxed">“{quote}”</blockquote>
      <p className="font-display mt-6 font-semibold">{name}</p>
      <p className="text-cream/70 text-sm">{detail}</p>
    </m.li>
  )
}

export function Gallery() {
  const id = SECTION_IDS.gallery
  return (
    <Section id={id}>
      <Container>
        <SectionHeading
          sectionId={id}
          eyebrow={gallery.eyebrow}
          title={gallery.title}
          lead={gallery.lead}
        />
        <m.ul
          variants={stagger}
          {...inViewProps}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {gallery.moves.map((move) => (
            <MoveCard key={`${move.type}-${move.route}`} {...move} />
          ))}
        </m.ul>

        <h3 className="sr-only">{gallery.testimonialsTitle}</h3>
        <m.ul variants={stagger} {...inViewProps} className="mt-16 grid gap-5 lg:grid-cols-3">
          {gallery.testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </m.ul>
        <Reveal className="mt-12 text-center">
          <CtaLink>{gallery.cta}</CtaLink>
        </Reveal>
      </Container>
    </Section>
  )
}

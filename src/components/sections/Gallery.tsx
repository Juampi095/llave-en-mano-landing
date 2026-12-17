import { Armchair, Clock, Package, Star } from 'lucide-react'
import { m } from 'motion/react'
import { useState } from 'react'
import {
  gallery,
  type Move,
  type MoveTone,
  type Photo,
  type Testimonial,
} from '../../content/landing'
import { SECTION_IDS } from '../../content/sections'
import { cn } from '../../lib/cn'
import { externalLinkProps } from '../../lib/links'
import { fadeUp, inViewProps, stagger } from '../../lib/motion'
import { UNSPLASH_HOME, unsplashImage, unsplashSrcSet, withUtm } from '../../lib/unsplash'
import { CtaLink } from '../ui/Cta'
import { Reveal } from '../ui/Reveal'
import { Container, Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const moves: Move[] = gallery.moves

const tones: Record<MoveTone, string> = {
  navy: 'from-navy to-navy-600 text-cream',
  blue: 'from-navy-600 to-navy-500 text-cream',
  kraft: 'from-kraft to-kraft-400 text-navy',
}

type MovePhotoProps = { photo: Photo; featured: boolean; onError: () => void }

/** Foto de Unsplash servida desde su CDN en el tamaño que pide el layout. */
function MovePhoto({ photo, featured, onError }: MovePhotoProps) {
  return (
    <img
      src={unsplashImage(photo.src, 800)}
      srcSet={unsplashSrcSet(photo.src)}
      sizes={
        featured
          ? '(min-width: 1024px) 760px, 100vw'
          : '(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw'
      }
      alt={photo.alt}
      loading="lazy"
      decoding="async"
      onError={onError}
      className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  )
}

/** Ilustración de respaldo: mudanza sin foto o foto que no cargó. */
function MoveIllustration({
  icon: Icon,
  tone,
  featured,
}: Pick<Move, 'icon' | 'tone'> & { featured: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        'absolute inset-0 flex items-center justify-center bg-gradient-to-br',
        tones[tone],
      )}
    >
      <Icon
        strokeWidth={1.25}
        className={cn(
          'transition-transform duration-500 group-hover:scale-110',
          featured ? 'size-36' : 'size-24',
        )}
      />
      <div className="absolute bottom-0 left-6 flex items-end gap-1.5">
        <span className="bg-cream/25 h-10 w-12 rounded-t-md" />
        <span className="bg-cream/35 h-14 w-14 rounded-t-md" />
        <span className="bg-cream/20 h-8 w-9 rounded-t-md" />
      </div>
    </div>
  )
}

function MoveDetails({ boxes, furniture, time }: Pick<Move, 'boxes' | 'furniture' | 'time'>) {
  const items = [
    { icon: Package, label: gallery.details.boxes(boxes) },
    { icon: Armchair, label: gallery.details.furniture(furniture) },
    { icon: Clock, label: time },
  ]
  return (
    <ul className="text-ink/70 mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
      {items.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-1.5">
          <Icon aria-hidden className="text-kraft-600 size-4" />
          {label}
        </li>
      ))}
    </ul>
  )
}

function PhotoCredit({ credit }: Pick<Photo, 'credit'>) {
  const { label, on, source } = gallery.photoCredit
  const linkClass = 'underline underline-offset-2'
  return (
    <p className="text-ink/50 mt-3 text-xs">
      {label}:{' '}
      <a href={withUtm(credit.url)} {...externalLinkProps} className={linkClass}>
        {credit.name}
      </a>{' '}
      {on}{' '}
      <a href={UNSPLASH_HOME} {...externalLinkProps} className={linkClass}>
        {source}
      </a>
    </p>
  )
}

function MoveCard({ move, featured }: { move: Move; featured: boolean }) {
  // Si la foto deja de existir en Unsplash, la tarjeta vuelve a la ilustración.
  const [photoFailed, setPhotoFailed] = useState(false)
  const photo = photoFailed ? undefined : move.photo
  return (
    <m.li
      variants={fadeUp}
      className={cn(
        'group border-navy/10 flex flex-col overflow-hidden rounded-3xl border bg-white',
        featured && 'lg:col-span-2 lg:row-span-2',
      )}
    >
      <div
        className={cn(
          'relative overflow-hidden',
          featured ? 'aspect-[4/3] lg:aspect-auto lg:flex-1' : 'aspect-[4/3]',
        )}
      >
        {photo ? (
          <MovePhoto photo={photo} featured={featured} onError={() => setPhotoFailed(true)} />
        ) : (
          <MoveIllustration icon={move.icon} tone={move.tone} featured={featured} />
        )}
        {featured && (
          <span className="bg-kraft text-navy absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold">
            {gallery.featuredLabel}
          </span>
        )}
      </div>
      <div className={cn('p-5', featured && 'lg:p-7')}>
        <h3 className={cn('text-navy font-bold', featured && 'text-xl')}>{move.type}</h3>
        <p className="text-ink/70 mt-1 text-sm">{move.route}</p>
        <MoveDetails boxes={move.boxes} furniture={move.furniture} time={move.time} />
        {photo && <PhotoCredit credit={photo.credit} />}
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
    <Section id={id} tone="white">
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
          {/* La tarjeta grande solo tiene sentido con foto; sin foto, grilla pareja. */}
          {moves.map((move, i) => (
            <MoveCard
              key={`${move.type}-${move.route}`}
              move={move}
              featured={i === 0 && Boolean(move.photo)}
            />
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

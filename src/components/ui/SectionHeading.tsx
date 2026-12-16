import { titleId, type SectionId } from '../../content/sections'
import { cn } from '../../lib/cn'
import { Reveal } from './Reveal'

/**
 * Eyebrow + título + bajada. El id del h2 sale de la sección, así
 * `aria-labelledby` de <Section> siempre apunta al título correcto.
 */
export function SectionHeading({
  sectionId,
  eyebrow,
  title,
  lead,
  align = 'center',
  onDark = false,
  size = 'md',
}: {
  sectionId: SectionId
  eyebrow: string
  title: string
  lead?: string
  align?: 'center' | 'left'
  onDark?: boolean
  size?: 'md' | 'lg'
}) {
  return (
    <Reveal className={cn(align === 'center' && 'mx-auto max-w-2xl text-center')}>
      <p
        className={cn(
          'text-sm font-semibold tracking-widest uppercase',
          onDark ? 'text-kraft' : 'text-kraft-600',
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={titleId(sectionId)}
        className={cn(
          'mt-3 text-3xl font-bold',
          size === 'lg' ? 'sm:text-5xl' : 'sm:text-4xl',
          onDark ? 'text-cream' : 'text-navy',
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cn('mt-4 text-lg', onDark ? 'text-cream/80' : 'text-ink/75')}>{lead}</p>
      )}
    </Reveal>
  )
}

import { m } from 'motion/react'
import { hero } from '../../content/landing'
import { isOfferActive } from '../../content/offer'
import { anchor, SECTION_IDS, titleId } from '../../content/sections'
import { cn } from '../../lib/cn'
import { DURATION, EASE_OUT, fadeUp, float, stagger } from '../../lib/motion'
import { CtaLink } from '../ui/Cta'
import { HeroIllustration } from './HeroIllustration'

const floatingCardPositions = ['top-6 -left-2 sm:left-0', 'right-0 -bottom-3 sm:right-4']
const floatingCardMotion = [float(-8, 4), float(8, 4.5)]

function TitleUnderline() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 12"
      preserveAspectRatio="none"
      className="text-kraft absolute -bottom-2 left-0 h-3 w-full"
    >
      <path
        d="M2 9C50 3 150 1 198 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Hero() {
  const id = SECTION_IDS.hero
  return (
    <section
      id={id}
      aria-labelledby={titleId(id)}
      className={cn(
        'bg-navy text-cream relative overflow-hidden pb-16 md:pb-24',
        // con la franja de oferta el header es más alto
        isOfferActive() ? 'pt-36 md:pt-44' : 'pt-28 md:pt-36',
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(var(--color-cream)_1px,transparent_1px)] [background-size:22px_22px] opacity-[0.07]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_1fr]">
        <m.div variants={stagger} initial="hidden" animate="show">
          <m.p
            variants={fadeUp}
            className="border-kraft/40 bg-kraft/10 text-kraft inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium"
          >
            <span className="bg-kraft size-2 rounded-full" aria-hidden />
            {hero.badge}
          </m.p>
          <m.h1
            variants={fadeUp}
            id={titleId(id)}
            className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {hero.titleStart}{' '}
            <span className="relative whitespace-nowrap">
              {hero.titleHighlight}
              <TitleUnderline />
            </span>
          </m.h1>
          <m.p variants={fadeUp} className="text-cream/85 mt-6 max-w-xl text-lg sm:text-xl">
            {hero.leadStart}{' '}
            <strong className="text-cream font-semibold">{hero.leadEmphasis}</strong>
          </m.p>
          <m.div variants={fadeUp} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <CtaLink size="lg" />
            <a
              href={anchor(SECTION_IDS.steps)}
              className="text-cream/90 decoration-kraft/60 hover:text-cream inline-flex items-center justify-center rounded-full px-5 py-3 font-medium underline underline-offset-4 transition-colors"
            >
              {hero.secondaryCta}
            </a>
          </m.div>
          <m.ul
            variants={fadeUp}
            className="text-cream/80 mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-6"
          >
            {hero.trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon aria-hidden className="text-kraft size-5" />
                {label}
              </li>
            ))}
          </m.ul>
        </m.div>

        <m.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: DURATION.base, ease: EASE_OUT }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <HeroIllustration label={hero.illustrationLabel} />
          {hero.floatingCards.map((card, i) => (
            <m.div
              key={card.text}
              {...floatingCardMotion[i]}
              className={cn(
                'bg-cream text-ink absolute rounded-2xl px-4 py-3 shadow-xl',
                floatingCardPositions[i],
              )}
            >
              <p className="text-ink/70 text-xs">{card.caption}</p>
              <p className="font-display text-navy text-sm font-bold">{card.text}</p>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  )
}

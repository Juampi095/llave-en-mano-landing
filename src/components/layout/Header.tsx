import { isOfferActive } from '../../content/offer'
import { anchor, SECTION_IDS } from '../../content/sections'
import { cta, navLinks, site } from '../../content/site'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../lib/cn'
import { CtaLink } from '../ui/Cta'
import { Logo } from '../ui/Logo'
import { OfferBar } from './OfferBar'

export function Header() {
  const scrolled = useScrolled()

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {isOfferActive() && <OfferBar hidden={scrolled} />}
      <div
        className={cn(
          'transition-[background-color,padding,box-shadow] duration-300',
          scrolled
            ? 'bg-navy/95 py-2.5 shadow-lg shadow-black/10 backdrop-blur-md'
            : 'bg-transparent py-4 md:py-6',
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5">
          <a
            href={anchor(SECTION_IDS.hero)}
            aria-label={`${site.brand}, ir al inicio`}
            className="text-cream"
          >
            <Logo />
          </a>
          <nav aria-label="Secciones" className="hidden lg:block">
            <ul className="text-cream/80 flex gap-7 text-sm font-medium">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a href={anchor(id)} className="hover:text-cream transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <CtaLink size="sm">
            <span className="sm:hidden">{cta.short}</span>
            <span className="hidden sm:inline">{cta.primary}</span>
          </CtaLink>
        </div>
      </div>
    </header>
  )
}

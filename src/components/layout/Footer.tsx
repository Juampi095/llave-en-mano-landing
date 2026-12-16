import { footer } from '../../content/landing'
import { anchor, SECTION_IDS } from '../../content/sections'
import { cta, CURRENT_YEAR, site } from '../../content/site'
import { externalLinkProps, whatsappLink } from '../../lib/links'
import { Logo } from '../ui/Logo'

export function Footer() {
  return (
    <footer className="bg-navy-800 text-cream/75 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo className="text-cream" />
          <p className="mt-4 text-sm leading-relaxed">{footer.tagline}</p>
        </div>
        <nav aria-label={footer.contactTitle} className="text-sm">
          <p className="font-display text-cream font-semibold">{footer.contactTitle}</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={anchor(SECTION_IDS.contact)} className="hover:text-cream">
                {cta.primary}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} {...externalLinkProps} className="hover:text-cream">
                {footer.whatsappLabel}
              </a>
            </li>
            <li>{site.hours}</li>
          </ul>
        </nav>
      </div>
      <div className="border-cream/10 text-cream/60 mx-auto mt-10 max-w-6xl border-t px-5 pt-6 text-xs">
        <p>
          © {CURRENT_YEAR} {site.brand}.
        </p>
        <p className="mt-1">{site.disclaimer}</p>
      </div>
    </footer>
  )
}

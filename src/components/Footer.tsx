import { whatsappLink } from '../lib/config'
import { Logo } from './Logo'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-navy-800 text-cream/75 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo className="text-cream" />
          <p className="mt-4 text-sm leading-relaxed">
            Mudanza Llave en Mano: embalamos, trasladamos y armamos. Vos solo abrís la puerta.
          </p>
        </div>
        <nav aria-label="Contacto" className="text-sm">
          <p className="font-display text-cream font-semibold">Contacto</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href="#presupuesto" className="hover:text-cream">
                Pedí tu presupuesto
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cream"
              >
                WhatsApp
              </a>
            </li>
            <li>Lunes a sábados de 8 a 20 h</li>
          </ul>
        </nav>
      </div>
      <div className="border-cream/10 text-cream/60 mx-auto mt-10 max-w-6xl border-t px-5 pt-6 text-xs">
        <p>© {YEAR} Mudanzas Nido.</p>
        <p className="mt-1">
          Mudanzas Nido es una marca ficticia: este sitio es un proyecto demostrativo de portfolio.
        </p>
      </div>
    </footer>
  )
}

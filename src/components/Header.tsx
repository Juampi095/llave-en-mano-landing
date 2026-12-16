import { useEffect, useState } from 'react'
import { CtaButton } from './CtaButton'
import { Logo } from './Logo'

const links = [
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#mudanzas', label: 'Mudanzas' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#preguntas', label: 'Preguntas' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,padding,box-shadow] duration-300 ${
        scrolled
          ? 'bg-navy/95 py-2.5 shadow-lg shadow-black/10 backdrop-blur-md'
          : 'bg-transparent py-4 md:py-6'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#inicio" aria-label="Mudanzas Nido, ir al inicio" className="text-cream">
          <Logo />
        </a>
        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="text-cream/80 flex gap-7 text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-cream transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <span className="hidden sm:block">
          <CtaButton size="sm">Pedí tu presupuesto</CtaButton>
        </span>
        <span className="sm:hidden">
          <CtaButton size="sm">Presupuesto</CtaButton>
        </span>
      </div>
    </header>
  )
}

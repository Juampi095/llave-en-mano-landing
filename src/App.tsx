import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { About } from './components/About'
import { Benefits } from './components/Benefits'
import { Faq } from './components/Faq'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Stats } from './components/Stats'
import { WhatsAppButton } from './components/WhatsAppButton'

export default function App() {
  return (
    // LazyMotion carga solo las funciones de animación que usamos (menos JS).
    // reducedMotion="user": si el sistema pide reducir movimiento, Motion
    // desactiva desplazamientos y escalas y deja solo cambios de opacidad.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="focus:bg-cream focus:text-navy sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:px-4 focus:py-2"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="main">
          <Hero />
          <Stats />
          <Benefits />
          <HowItWorks />
          <Gallery />
          <About />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
        <WhatsAppButton />
      </MotionConfig>
    </LazyMotion>
  )
}

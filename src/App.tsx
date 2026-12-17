import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { About } from './components/sections/About'
import { Benefits } from './components/sections/Benefits'
import { DemoToast } from './components/ui/DemoToast'
import { Comparison } from './components/sections/Comparison'
import { Faq } from './components/sections/Faq'
import { FinalCta } from './components/sections/FinalCta'
import { Footer } from './components/layout/Footer'
import { Gallery } from './components/sections/Gallery'
import { Header } from './components/layout/Header'
import { Hero } from './components/sections/Hero'
import { HowItWorks } from './components/sections/HowItWorks'
import { Stats } from './components/sections/Stats'
import { WhatsAppButton } from './components/layout/WhatsAppButton'

const MAIN_ID = 'contenido'

export default function App() {
  return (
    // LazyMotion carga solo las funciones de animación que usamos (menos JS).
    // reducedMotion="user": si el sistema pide reducir movimiento, Motion
    // desactiva desplazamientos y escalas y deja solo cambios de opacidad.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href={`#${MAIN_ID}`}
          className="focus:bg-cream focus:text-navy sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:px-4 focus:py-2"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id={MAIN_ID}>
          <Hero />
          <Stats />
          <Benefits />
          <Comparison />
          <HowItWorks />
          <Gallery />
          <About />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
        <WhatsAppButton />
        <DemoToast />
      </MotionConfig>
    </LazyMotion>
  )
}

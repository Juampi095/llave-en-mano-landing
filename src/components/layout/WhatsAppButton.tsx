import { m } from 'motion/react'
import { cta, isWhatsappDemo } from '../../content/site'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'
import { WhatsAppLink } from '../ui/WhatsAppLink'

const label = isWhatsappDemo ? cta.whatsapp : `${cta.whatsapp} (se abre en una pestaña nueva)`

export function WhatsAppButton() {
  return (
    <m.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6"
    >
      <WhatsAppLink aria-label={label} className="group flex items-center gap-2">
        <span className="text-ink pointer-events-none hidden rounded-full bg-white px-4 py-2 text-sm font-medium opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:block">
          {cta.whatsappHint}
        </span>
        <span className="bg-wa relative flex size-14 items-center justify-center rounded-full text-white shadow-xl shadow-black/20">
          <span
            aria-hidden
            className="bg-wa absolute inset-0 animate-ping rounded-full opacity-30 [animation-duration:2.5s] motion-reduce:hidden"
          />
          <WhatsAppIcon className="relative size-7" />
        </span>
      </WhatsAppLink>
    </m.div>
  )
}

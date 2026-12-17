import { Info, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { demoCopy } from '../../content/site'
import { useDemoNotice } from '../../hooks/useDemoNotice'
import { hideDemoNotice } from '../../lib/demoNotice'
import { DURATION, EASE_OUT } from '../../lib/motion'

/** Aviso flotante para las acciones que en la demo no van a ningún lado. */
export function DemoToast() {
  const message = useDemoNotice()
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-24 z-[55] flex justify-center sm:bottom-8"
    >
      <AnimatePresence>
        {message && (
          <m.div
            key={message}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT }}
            className="bg-navy text-cream pointer-events-auto flex max-w-md items-start gap-3 rounded-2xl px-4 py-3 text-sm shadow-2xl shadow-black/30"
          >
            <Info aria-hidden className="text-kraft mt-0.5 size-5 shrink-0" />
            <p>{message}</p>
            <button
              type="button"
              onClick={hideDemoNotice}
              aria-label={demoCopy.close}
              className="text-cream/70 hover:text-cream -mr-1 shrink-0 rounded-full p-0.5"
            >
              <X aria-hidden className="size-4" />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}

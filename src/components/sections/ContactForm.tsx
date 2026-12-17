import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { contactCopy, contactFields } from '../../content/contactForm'
import { isOfferActive, launchOffer, offerCopy } from '../../content/offer'
import { cta } from '../../content/site'
import { useContactForm } from '../../hooks/useContactForm'
import { isContactDemo } from '../../lib/contactApi'
import { externalLinkProps, whatsappLink } from '../../lib/links'
import { pressable } from '../../lib/motion'
import { ctaClassName } from '../ui/ctaStyles'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'
import { FormField } from './FormField'

const swap = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
}

function SuccessMessage({
  firstName,
  withOffer,
  onReset,
}: {
  firstName: string
  withOffer: boolean
  onReset: () => void
}) {
  return (
    <m.div key="sent" {...swap} className="py-10 text-center" role="status">
      <CheckCircle2 aria-hidden className="text-navy mx-auto size-14" />
      <h3 className="text-navy mt-4 text-2xl font-bold">{contactCopy.success.title(firstName)}</h3>
      <p className="text-ink/80 mt-2">
        {isContactDemo ? contactCopy.demo.successText : contactCopy.success.text}
      </p>
      {withOffer && <p className="text-navy mt-2 font-semibold">{offerCopy.successNote}</p>}
      <button
        type="button"
        onClick={onReset}
        className="text-navy mt-6 text-sm font-semibold underline underline-offset-4"
      >
        {contactCopy.success.again}
      </button>
    </m.div>
  )
}

export function ContactForm() {
  const { status, fieldErrors, handleSubmit, reset } = useContactForm()
  const sending = status.kind === 'sending'
  const offerActive = isOfferActive()

  return (
    <div className="bg-cream text-ink rounded-3xl p-6 shadow-2xl shadow-black/30 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status.kind === 'sent' ? (
          <SuccessMessage firstName={status.firstName} withOffer={offerActive} onReset={reset} />
        ) : (
          <m.form key="form" {...swap} onSubmit={handleSubmit} aria-labelledby="form-title">
            <h3 id="form-title" className="text-navy text-2xl font-bold">
              {contactCopy.title}
            </h3>
            <p className="text-ink/70 mt-1 text-sm">
              {contactCopy.subtitle}
              {offerActive && (
                <strong className="text-navy font-semibold"> {offerCopy.formNote}</strong>
              )}
            </p>
            {offerActive && <input type="hidden" name="offer" value={launchOffer.code} />}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {contactFields.map((field) => (
                <FormField key={field.name} field={field} error={fieldErrors[field.name]} />
              ))}
            </div>

            {/* honeypot anti-spam: invisible para personas */}
            <div aria-hidden className="absolute -left-[9999px]">
              <label htmlFor="company">{contactCopy.honeypotLabel}</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" />
            </div>

            {status.kind === 'error' && (
              <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
                {status.message}
              </p>
            )}

            <m.button
              type="submit"
              disabled={sending}
              {...pressable}
              className={ctaClassName('lg', 'mt-6 w-full')}
            >
              {sending ? contactCopy.sending : contactCopy.submit}
              {sending ? (
                <Loader2 aria-hidden className="size-5 animate-spin" />
              ) : (
                <Send aria-hidden className="size-5" />
              )}
            </m.button>
            {isContactDemo && (
              <p className="text-ink/60 mt-3 text-center text-xs">{contactCopy.demo.note}</p>
            )}
            <p className="text-ink/70 mt-4 text-center text-sm">
              {contactCopy.whatsappPrompt}{' '}
              <a
                href={whatsappLink()}
                {...externalLinkProps}
                className="text-navy inline-flex items-center gap-1 font-semibold underline underline-offset-4"
              >
                <WhatsAppIcon className="size-4" /> {cta.whatsapp}
              </a>
            </p>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  )
}

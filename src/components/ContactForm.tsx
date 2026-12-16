import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { whatsappLink } from '../lib/config'
import { WhatsAppIcon } from './WhatsAppIcon'

const SIZES = ['Monoambiente', '2 ambientes', '3 ambientes', '4 ambientes o más / casa', 'Oficina']

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent'; name: string }
  | { kind: 'error'; message: string; fields?: Record<string, string> }

const input =
  'mt-1.5 w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-ink placeholder:text-ink/40 transition-colors focus:border-navy-600 focus:outline-none focus:ring-2 focus:ring-navy-600/30 aria-[invalid=true]:border-red-600'

function Field({
  label,
  name,
  error,
  optional,
  children,
}: {
  label: string
  name: string
  error?: string
  optional?: boolean
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={name} className="text-navy text-sm font-medium">
        {label}
        {optional && <span className="text-ink/60 font-normal"> (opcional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

const TODAY = new Date().toISOString().slice(0, 10)

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const fieldErrors = status.kind === 'error' ? (status.fields ?? {}) : {}

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const body = (await res.json().catch(() => ({}))) as {
        error?: string
        fields?: Record<string, string>
      }
      if (!res.ok) {
        setStatus({
          kind: 'error',
          message: body.error ?? 'No pudimos enviar tu pedido.',
          fields: body.fields,
        })
        return
      }
      form.reset()
      setStatus({ kind: 'sent', name: data.name.split(' ')[0] })
    } catch {
      setStatus({
        kind: 'error',
        message: 'No pudimos conectarnos. Revisá tu conexión o escribinos por WhatsApp.',
      })
    }
  }

  const err = (name: string) =>
    fieldErrors[name] ? { 'aria-invalid': true as const, 'aria-describedby': `${name}-error` } : {}

  return (
    <div className="bg-cream text-ink rounded-3xl p-6 shadow-2xl shadow-black/30 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status.kind === 'sent' ? (
          <m.div
            key="sent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-10 text-center"
            role="status"
          >
            <CheckCircle2 aria-hidden className="text-navy mx-auto size-14" />
            <h3 className="text-navy mt-4 text-2xl font-bold">¡Listo, {status.name}!</h3>
            <p className="text-ink/80 mt-2">
              Recibimos tu pedido. Te escribimos hoy mismo con tu presupuesto.
            </p>
            <button
              type="button"
              onClick={() => setStatus({ kind: 'idle' })}
              className="text-navy mt-6 text-sm font-semibold underline underline-offset-4"
            >
              Enviar otro pedido
            </button>
          </m.div>
        ) : (
          <m.form
            key="form"
            exit={{ opacity: 0, y: -12 }}
            onSubmit={onSubmit}
            aria-labelledby="form-title"
          >
            <h3 id="form-title" className="text-navy text-2xl font-bold">
              Pedí tu presupuesto
            </h3>
            <p className="text-ink/70 mt-1 text-sm">
              Gratis, sin compromiso y con respuesta en el día.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Nombre" name="name" error={fieldErrors.name}>
                <input
                  id="name"
                  name="name"
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  className={input}
                  placeholder="Ana Pérez"
                  {...err('name')}
                />
              </Field>
              <Field label="Teléfono / WhatsApp" name="phone" error={fieldErrors.phone}>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  maxLength={30}
                  autoComplete="tel"
                  inputMode="tel"
                  className={input}
                  placeholder="11 2345 6789"
                  {...err('phone')}
                />
              </Field>
              <Field label="Email" name="email" optional error={fieldErrors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  maxLength={120}
                  autoComplete="email"
                  className={`${input}`}
                  placeholder="ana@email.com"
                  {...err('email')}
                />
              </Field>
              <Field label="Fecha estimada" name="date" optional>
                <input id="date" name="date" type="date" min={TODAY} className={input} />
              </Field>
              <Field label="Desde (barrio o ciudad)" name="from" error={fieldErrors.from}>
                <input
                  id="from"
                  name="from"
                  required
                  maxLength={120}
                  className={input}
                  placeholder="Palermo, CABA"
                  {...err('from')}
                />
              </Field>
              <Field label="Hacia (barrio o ciudad)" name="to" error={fieldErrors.to}>
                <input
                  id="to"
                  name="to"
                  required
                  maxLength={120}
                  className={input}
                  placeholder="Caballito, CABA"
                  {...err('to')}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="¿Qué tamaño tiene tu casa?" name="size" optional>
                  <select id="size" name="size" defaultValue="" className={input}>
                    <option value="">Elegí una opción</option>
                    {SIZES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Algo que debamos saber" name="message" optional>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    maxLength={1000}
                    className={input}
                    placeholder="Piano, escaleras, ascensor chico, mascotas…"
                  />
                </Field>
              </div>
            </div>

            {/* honeypot anti-spam: invisible para personas */}
            <div aria-hidden className="absolute -left-[9999px]">
              <label htmlFor="company">No completar</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" />
            </div>

            {status.kind === 'error' && (
              <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
                {status.message}
              </p>
            )}

            <m.button
              type="submit"
              disabled={status.kind === 'sending'}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="bg-cta font-display shadow-cta/30 hover:bg-cta-hover mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-lg font-semibold text-white shadow-lg transition-colors disabled:cursor-wait disabled:opacity-80"
            >
              {status.kind === 'sending' ? (
                <>
                  <Loader2 aria-hidden className="size-5 animate-spin" /> Enviando…
                </>
              ) : (
                <>
                  Pedí tu presupuesto <Send aria-hidden className="size-5" />
                </>
              )}
            </m.button>
            <p className="text-ink/70 mt-4 text-center text-sm">
              ¿Preferís hablar ya?{' '}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy inline-flex items-center gap-1 font-semibold underline underline-offset-4"
              >
                <WhatsAppIcon className="size-4" /> Escribinos por WhatsApp
              </a>
            </p>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  )
}

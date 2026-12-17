import { contactCopy } from '../content/contactForm'

export const CONTACT_ENDPOINT = '/api/contact'

/**
 * Modo del formulario. Por defecto "demo": valida y simula el envío sin backend
 * (landing de portfolio, sin canales reales). Con VITE_CONTACT_MODE=email usa
 * /api/contact y Resend (ver README › Variables de entorno).
 */
export const isContactDemo = import.meta.env.VITE_CONTACT_MODE !== 'email'
const DEMO_DELAY_MS = 900

export type FieldErrors = Partial<Record<string, string>>
export type ContactResult = { ok: true } | { ok: false; message: string; fields?: FieldErrors }

/** Envía el pedido según el modo: simulado en demo, a la función serverless en email. */
export async function submitContact(data: Record<string, string>): Promise<ContactResult> {
  if (!isContactDemo) return sendContactRequest(data)
  await new Promise((resolve) => setTimeout(resolve, DEMO_DELAY_MS))
  return { ok: true }
}

/** Envía el pedido a la función serverless y normaliza la respuesta. */
export async function sendContactRequest(data: Record<string, string>): Promise<ContactResult> {
  try {
    const res = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (res.ok) return { ok: true }
    const body = (await res.json().catch(() => ({}))) as { error?: string; fields?: FieldErrors }
    return { ok: false, message: body.error ?? contactCopy.errors.generic, fields: body.fields }
  } catch {
    return { ok: false, message: contactCopy.errors.network }
  }
}

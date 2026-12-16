import { contactCopy } from '../content/contactForm'

export const CONTACT_ENDPOINT = '/api/contact'

export type FieldErrors = Partial<Record<string, string>>
export type ContactResult = { ok: true } | { ok: false; message: string; fields?: FieldErrors }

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

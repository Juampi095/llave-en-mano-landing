import type { VercelRequest, VercelResponse } from '@vercel/node'
import { Resend } from 'resend'

// Variables de entorno (Vercel → Settings → Environment Variables):
//   RESEND_API_KEY      (obligatoria) API key de Resend
//   CONTACT_TO_EMAIL    (obligatoria) a quién llegan los pedidos; varios separados por coma
//   CONTACT_FROM_EMAIL  (opcional) remitente de un dominio verificado en Resend.
//                       Sin dominio propio se usa onboarding@resend.dev, que solo
//                       puede enviar al email de la cuenta de Resend.

type Fields = {
  name: string
  phone: string
  email: string
  from: string
  to: string
  date: string
  size: string
  message: string
  offer: string
}

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : ''

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  )

function parseBody(body: unknown): Record<string, unknown> {
  if (typeof body === 'string') {
    try {
      return JSON.parse(body)
    } catch {
      return {}
    }
  }
  return body && typeof body === 'object' ? (body as Record<string, unknown>) : {}
}

export function validate(raw: Record<string, unknown>) {
  const data: Fields = {
    name: clean(raw.name, 80),
    phone: clean(raw.phone, 30),
    email: clean(raw.email, 120),
    from: clean(raw.from, 120),
    to: clean(raw.to, 120),
    date: clean(raw.date, 10),
    size: clean(raw.size, 40),
    message: typeof raw.message === 'string' ? raw.message.trim().slice(0, 1000) : '',
    offer: clean(raw.offer, 40),
  }
  const errors: Partial<Record<keyof Fields, string>> = {}
  if (data.name.length < 2) errors.name = 'Contanos tu nombre.'
  if (!/^\+?[\d\s()-]{8,}$/.test(data.phone)) errors.phone = 'Revisá el teléfono.'
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email))
    errors.email = 'Revisá el email.'
  if (!data.from) errors.from = 'Contanos desde dónde te mudás.'
  if (!data.to) errors.to = 'Contanos hacia dónde te mudás.'
  if (data.date && !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) data.date = ''
  return { data, errors }
}

// Paleta de la marca para el email (los clientes de correo no leen CSS externo).
const EMAIL_COLORS = { navy: '#0F2A44', ink: '#1E293B', cream: '#F7F1E8', muted: '#64748B' }
const DEFAULT_FROM = 'Llave en Mano <onboarding@resend.dev>'

function renderEmail(d: Fields) {
  const rows: [string, string][] = [
    ['Nombre', d.name],
    ['Teléfono', d.phone],
    ['Email', d.email || '—'],
    ['Desde', d.from],
    ['Hacia', d.to],
    ['Fecha estimada', d.date || 'A definir'],
    ['Tamaño', d.size || 'No indicado'],
    ['Comentarios', d.message || '—'],
    ['Oferta', d.offer || 'Sin oferta'],
  ]
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n')
  const html = `
    <div style="font-family:Arial,sans-serif;color:${EMAIL_COLORS.ink};max-width:560px">
      <h2 style="color:${EMAIL_COLORS.navy};margin:0 0 16px">Nuevo pedido de presupuesto · Llave en Mano</h2>
      <table cellpadding="8" style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="background:${EMAIL_COLORS.cream};font-weight:bold;width:140px;vertical-align:top">${k}</td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
          )
          .join('')}
      </table>
      <p style="margin-top:20px;color:${EMAIL_COLORS.muted};font-size:13px">Recordá responder en el día.</p>
    </div>`
  return { text, html }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Método no permitido.' })
  }

  const raw = parseBody(req.body)

  // Honeypot: los bots completan el campo oculto. Respondemos OK sin enviar.
  if (clean(raw.company, 100)) return res.status(200).json({ ok: true })

  const { data, errors } = validate(raw)
  if (Object.keys(errors).length > 0) {
    return res.status(422).json({ error: 'Revisá los datos marcados.', fields: errors })
  }

  const apiKey = process.env.RESEND_API_KEY
  const toEmail = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !toEmail) {
    console.error('[contact] Faltan RESEND_API_KEY o CONTACT_TO_EMAIL')
    return res.status(500).json({
      error: 'El formulario no está disponible en este momento. Escribinos por WhatsApp.',
    })
  }

  const { text, html } = renderEmail(data)
  const { error } = await new Resend(apiKey).emails.send({
    from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
    to: toEmail
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    replyTo: data.email || undefined,
    subject: `Presupuesto Llave en Mano${data.offer ? ` [${data.offer}]` : ''}: ${data.name} (${data.from} → ${data.to})`,
    text,
    html,
  })

  if (error) {
    console.error('[contact] Error de Resend:', error)
    return res.status(502).json({
      error: 'No pudimos enviar tu pedido. Probá de nuevo o escribinos por WhatsApp.',
    })
  }

  return res.status(200).json({ ok: true })
}

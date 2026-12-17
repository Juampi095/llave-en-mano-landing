import { site } from './site'

// Oferta de lanzamiento: se configura solo acá. Al pasar la fecha límite
// desaparece sola de toda la página (barra, CTA final y formulario).
export const launchOffer = {
  code: 'LANZAMIENTO15',
  discountPercent: 15,
  /** Último día válido, inclusive, en hora de Argentina. */
  lastDay: '2027-01-31',
  utcOffset: '-03:00',
  /** La mudanza tiene que hacerse dentro de estos días desde la reserva. */
  moveWithinDays: 60,
} as const

const MS_PER_DAY = 86_400_000
const offerEnd = new Date(`${launchOffer.lastDay}T23:59:59${launchOffer.utcOffset}`)

export const isOfferActive = (now = new Date()) => now <= offerEnd

/** Días que quedan contando hoy (el último día devuelve 1). */
export const offerDaysLeft = (now = new Date()) =>
  Math.max(0, Math.ceil((offerEnd.getTime() - now.getTime()) / MS_PER_DAY))

export const offerDeadlineLabel = new Intl.DateTimeFormat('es-AR', {
  day: 'numeric',
  month: 'long',
  timeZone: 'America/Argentina/Buenos_Aires',
}).format(offerEnd)

const discount = `${launchOffer.discountPercent}% off`

export const offerCopy = {
  badge: 'Precio de lanzamiento',
  bar: `${discount} en tu ${site.product} reservando hasta el ${offerDeadlineLabel}.`,
  barShort: `${discount} hasta el ${offerDeadlineLabel}`,
  barLink: 'Pedir presupuesto',
  daysLeft: (days: number) => (days === 1 ? 'Último día' : `Quedan ${days} días`),
  cardTitle: `${discount} por lanzamiento`,
  cardText: `Pedí tu presupuesto hasta el ${offerDeadlineLabel} y el descuento ya viene aplicado. Vale para mudanzas hasta ${launchOffer.moveWithinDays} días después de la reserva.`,
  formNote: `Incluye el ${discount} de lanzamiento.`,
  successNote: `Tu presupuesto va a incluir el ${discount} de lanzamiento.`,
}

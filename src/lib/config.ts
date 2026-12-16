// Número en formato internacional sin "+" ni espacios (ej. 5491123456789).
// Se configura con VITE_WHATSAPP_NUMBER en Vercel / .env.local.
export const WHATSAPP_NUMBER: string = import.meta.env.VITE_WHATSAPP_NUMBER || '5491100000000'

export function whatsappLink(
  text = 'Hola Nido! Quiero pedir un presupuesto para la Mudanza Llave en Mano.',
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export const CONTACT_ANCHOR = '#presupuesto'

/**
 * Fotos de Unsplash usadas por hotlinking, como piden sus guías de la API:
 * la imagen se sirve desde images.unsplash.com (con su `ixid`) y se cita al
 * autor y a Unsplash con parámetros UTM. Ver README › Fotos.
 */
const UTM = 'utm_source=mudanzas_nido_landing&utm_medium=referral'

export const UNSPLASH_HOME = `https://unsplash.com/?${UTM}`

/** Agrega los UTM que Unsplash pide en los links de atribución. */
export function withUtm(url: string): string {
  return `${url}${url.includes('?') ? '&' : '?'}${UTM}`
}

/** Anchos que se piden al CDN de Unsplash para el srcset. */
export const PHOTO_WIDTHS = [480, 800, 1200, 1600] as const

/** URL redimensionada en el CDN de Unsplash (Imgix) en webp. */
export function unsplashImage(src: string, width: number): string {
  return `${src}&w=${width}&fm=webp&q=75`
}

export function unsplashSrcSet(src: string): string {
  return PHOTO_WIDTHS.map((w) => `${unsplashImage(src, w)} ${w}w`).join(', ')
}

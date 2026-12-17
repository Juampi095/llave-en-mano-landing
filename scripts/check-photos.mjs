// Verifica que las fotos de Unsplash de la galería sigan disponibles.
// Pega directo al CDN de imágenes: no usa la API key ni consume su límite.
// Uso: npm run check:photos
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../src/content/landing.ts', import.meta.url), 'utf8')
const urls = [...source.matchAll(/https:\/\/images\.unsplash\.com\/[^'"\s]+/g)].map((m) => m[0])

if (urls.length === 0) {
  console.log('No hay fotos de Unsplash en src/content/landing.ts')
  process.exit(0)
}

let broken = 0
for (const url of urls) {
  const res = await fetch(`${url}&w=64&fm=webp`, { method: 'HEAD' })
  const id = new URL(url).pathname.slice(1)
  console.log(`${res.ok ? 'OK   ' : 'FALLA'} ${res.status} ${id}`)
  if (!res.ok) broken++
}

if (broken > 0) {
  console.error(
    `\n${broken} foto(s) no disponibles: la tarjeta muestra la ilustración de respaldo.`,
  )
  process.exit(1)
}
console.log(`\nLas ${urls.length} fotos están disponibles.`)

// Captura cada sección de la landing (desktop y mobile).
// Uso: node scripts/screenshots.mjs [url]   (por defecto http://localhost:4173)
// Usa Microsoft Edge instalado (channel "msedge"); en Mac/Linux cambiar a "chrome".
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright-core'

const url = process.argv[2] ?? 'http://localhost:4173'
const outDir = 'screenshots'
const sections = [
  ['01-hero', '#inicio'],
  ['02-beneficios', '#beneficios'],
  ['03-como-funciona', '#como-funciona'],
  ['04-mudanzas-testimonios', '#mudanzas'],
  ['05-quienes-somos', '#nosotros'],
  ['06-preguntas-frecuentes', '#preguntas'],
  ['07-cta-final', '#presupuesto'],
]
const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
}

await mkdir(outDir, { recursive: true })
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL ?? 'msedge' })

for (const [device, viewport] of Object.entries(viewports)) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2 })
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)

  // Recorre la página para disparar las animaciones de entrada.
  const height = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < height; y += 400) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(120)
  }
  await page.waitForTimeout(1500) // contadores y cascadas terminados

  // Abre la primera pregunta para mostrar el acordeón.
  await page.locator('#preguntas button[aria-expanded]').first().click()
  await page.waitForTimeout(400)

  await page.mouse.move(0, 0) // sin hover sobre tarjetas
  for (const [name, selector] of sections) {
    const isHero = selector === '#inicio'
    await page.evaluate((hide) => {
      for (const el of document.querySelectorAll('header, a[aria-label^="Escribinos"]'))
        el.style.visibility = hide ? 'hidden' : ''
    }, !isHero)
    const el = page.locator(selector)
    await el.scrollIntoViewIfNeeded()
    await page.waitForTimeout(250)
    // La sección de stats va pegada al hero: la incluimos en su captura.
    if (isHero) {
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.waitForTimeout(250)
      await page.screenshot({ path: `${outDir}/${name}-${device}.png` })
    } else {
      await el.screenshot({ path: `${outDir}/${name}-${device}.png` })
    }
    console.log(`✓ ${name}-${device}.png`)
  }
  await page.close()
}
await browser.close()

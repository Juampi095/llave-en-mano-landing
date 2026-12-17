# Llave en Mano · Mudanzas

Landing de lanzamiento para el servicio **Mudanza Llave en Mano** de *Llave en Mano*
(marca ficticia, proyecto de portfolio). Objetivo: convertir visitas en pedidos de
presupuesto por formulario o WhatsApp, con respuesta en el día.

## Secciones

1. Hero con propuesta de valor y CTA, más contadores animados
2. Beneficios
3. Cómo funciona (3 pasos)
4. Mudanzas realizadas (galería + testimonios)
5. Quiénes somos
6. Preguntas frecuentes (acordeón accesible + datos estructurados `FAQPage`)
7. CTA final con formulario de presupuesto

Botón flotante de WhatsApp en toda la página y CTA "Pedí tu presupuesto" en el header y en cada sección.

## Stack

- React + TypeScript + Vite
- Tailwind CSS v4 (paleta y tipografías en `src/index.css`)
- Motion (`LazyMotion` + `domAnimation` para cargar menos JS), con `reducedMotion="user"`
- Función serverless en Vercel (`api/contact.ts`) que envía el pedido por email con Resend
- Sora (títulos) + Inter (texto), autoalojadas con Fontsource

## Estructura

```
api/contact.ts            función serverless (Vercel) que envía el pedido con Resend
src/content/              TODO el texto y los datos de la landing
  sections.ts             ids de sección (anclas, nav, aria, capturas): única fuente
  site.ts                 marca, CTAs, nav, WhatsApp, año de fundación
  landing.ts              copy y datos de cada sección
  contactForm.ts          configuración de los campos del formulario
src/lib/                  lógica pura: cn, links, motion (variantes), contactApi, unsplash
src/hooks/                useContactForm, useCountUp, useScrolled
src/components/ui/        piezas reutilizables: Section, SectionHeading, CtaLink, IconBadge, Reveal…
src/components/layout/    Header, Footer, WhatsAppButton
src/components/sections/  una sección por archivo; solo presentación
```

Para cambiar textos, precios o preguntas se edita `src/content/`; los componentes no tienen copy.
Los colores salen de los tokens de `src/index.css` (también en los SVG, con `fill-*`/`stroke-*`).

## Flujo de ramas

`feature/*` → PR a `develop` → PR de `develop` a `main` (producción en Vercel).

## Desarrollo

```bash
npm install
npm run dev        # landing en http://localhost:5173 (sin /api)
npm run build      # typecheck (app + api) y build
npm run lint
```

En modo demo (por defecto) el formulario anda igual con `npm run dev`. En modo `email`,
`npm run dev` no ejecuta `/api/contact`: probalo en el deploy de Vercel (o con `vercel dev`).

## Variables de entorno

Ver `.env.example`. **Sin ninguna variable la landing funciona completa en modo demo** (es una landing de
portfolio, sin canales de contacto reales):

- El formulario valida y muestra la confirmación, pero no envía nada.
- Los botones de WhatsApp siguen visibles y muestran un aviso de qué harían en la versión real.

Para activar los canales reales, en Vercel → Settings → Environment Variables:

| Variable | Dónde se usa | Obligatoria |
|---|---|---|
| `VITE_CONTACT_MODE` | `email` activa el envío real; sin valor = demo | No |
| `RESEND_API_KEY` | `api/contact.ts` | Solo con `VITE_CONTACT_MODE=email` |
| `CONTACT_TO_EMAIL` | `api/contact.ts`: a quién llegan los pedidos | Solo con `VITE_CONTACT_MODE=email` |
| `CONTACT_FROM_EMAIL` | Remitente con dominio verificado en Resend | No (por defecto `onboarding@resend.dev`) |
| `VITE_WHATSAPP_NUMBER` | Links de WhatsApp (formato `5491123456789`) | No: sin valor, WhatsApp queda en demo |

> Sin dominio verificado, Resend solo permite enviar desde `onboarding@resend.dev`
> **al email de la propia cuenta de Resend**. Para una demo alcanza.

Las variables `VITE_*` se incrustan en el build: después de cambiarlas hay que volver a desplegar.

## Deploy

Repo de GitHub importado en Vercel (preset Vite, sin configuración extra). Cada push
a `main` publica a producción; cada PR genera un preview.

## Fotos de la galería

Las fotos de "Mudanzas realizadas" son de [Unsplash](https://unsplash.com/?utm_source=llave_en_mano_landing&utm_medium=referral)
(licencia Unsplash, uso gratuito). Siguiendo las guías de su API:

- Se sirven por **hotlinking** desde `images.unsplash.com` (URL con su `ixid`), en el
  tamaño que pide el layout (`src/lib/unsplash.ts`). La landing no usa la API key ni
  hace requests a la API: los visitantes no consumen ningún límite.
- Cada tarjeta cita al autor y a Unsplash con links con UTM.
- Al elegirlas se disparó su `download_location` (una vez, localmente).

Créditos: Dina Badamshina, Egor Ivlev, Chloë Forbes-Kindlen, Paul Yong, Prachi Gautam
y Jakub Żerdzicki.

Si un autor borra una foto, esa tarjeta vuelve sola a la ilustración de respaldo.
Para revisarlas (sin key, va directo al CDN):

```bash
npm run check:photos
```

Para cambiar una foto se edita `photo` en `gallery.moves` (`src/content/landing.ts`).
La `UNSPLASH_ACCESS_KEY` (solo la Access Key, nunca la Secret) va en un `.env` local
ignorado por git y solo hace falta para buscar fotos nuevas; no se carga en Vercel.

## Capturas

```bash
npm run build && npx vite preview --port 4173   # o usar la URL publicada
npm run screenshots -- https://tu-proyecto.vercel.app
```

Genera `screenshots/NN-seccion-{desktop,mobile}.png` usando Microsoft Edge
(`BROWSER_CHANNEL=chrome` para usar Chrome).

## Decisiones de diseño

- El naranja de marca `#D4581F` con texto blanco da 4.03:1 (no pasa WCAG AA). Los
  botones usan `#C2501C` (4.71:1) y `#A8441A` en hover. El naranja queda reservado a los CTAs.
- Verde `#25D366` solo en el botón de WhatsApp.
- Las animaciones duran 0,45 s como máximo; nada bloquea ver el CTA.
- Formulario con honeypot anti-spam, validación en cliente y servidor, y escape del HTML del email.

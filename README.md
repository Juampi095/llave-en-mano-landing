# Mudanzas Nido · Mudanza Llave en Mano

Landing de lanzamiento para el servicio **Mudanza Llave en Mano** de *Mudanzas Nido*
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

`npm run dev` no ejecuta la función `/api/contact`; para probar el formulario de
punta a punta usá el deploy de Vercel (o `vercel dev` si tenés el CLI).

## Variables de entorno

Ver `.env.example`. En Vercel → Settings → Environment Variables:

| Variable | Dónde se usa | Obligatoria |
|---|---|---|
| `RESEND_API_KEY` | `api/contact.ts` | Sí, para el formulario |
| `CONTACT_TO_EMAIL` | `api/contact.ts`: a quién llegan los pedidos | Sí, para el formulario |
| `CONTACT_FROM_EMAIL` | Remitente con dominio verificado en Resend | No (por defecto `onboarding@resend.dev`) |
| `VITE_WHATSAPP_NUMBER` | Links de WhatsApp (formato `5491123456789`) | No (hay un placeholder) |

> Sin dominio verificado, Resend solo permite enviar desde `onboarding@resend.dev`
> **al email de la propia cuenta de Resend**. Para una demo alcanza.

Las variables `VITE_*` se incrustan en el build: después de cambiarlas hay que volver a desplegar.

## Deploy

Repo de GitHub importado en Vercel (preset Vite, sin configuración extra). Cada push
a `main` publica a producción; cada PR genera un preview.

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

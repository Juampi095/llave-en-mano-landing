// Ilustración propia: casa nueva con la puerta abierta y cajas ya embaladas.
// Colores tomados de los tokens del tema (clases fill-*/stroke-*).

type Box = {
  x: number
  y: number
  w: number
  h: number
  lid: number
  tape: number
  body: string
  top: string
}

const boxes: Box[] = [
  { x: 262, y: 300, w: 96, h: 74, lid: 14, tape: 18, body: 'fill-kraft', top: 'fill-kraft-400' },
  {
    x: 372,
    y: 318,
    w: 72,
    h: 56,
    lid: 11,
    tape: 16,
    body: 'fill-kraft-400',
    top: 'fill-kraft-500',
  },
  { x: 282, y: 244, w: 66, h: 56, lid: 11, tape: 16, body: 'fill-kraft-100', top: 'fill-kraft' },
]

function PackedBox({ x, y, w, h, lid, tape, body, top }: Box) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" className={body} />
      <rect x={x} y={y} width={w} height={lid} rx="4" className={top} />
      <rect
        x={x + (w - tape) / 2}
        y={y}
        width={tape}
        height={h}
        className="fill-cream"
        opacity=".75"
      />
    </g>
  )
}

export function HeroIllustration({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 480 420" role="img" aria-label={label} className="h-auto w-full">
      <defs>
        <linearGradient id="door-light" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-cream)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-kraft)' }} />
        </linearGradient>
        <linearGradient id="house" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-navy-600)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-navy-700)' }} />
        </linearGradient>
      </defs>

      <ellipse cx="240" cy="382" rx="220" ry="22" className="fill-navy-800" />

      {/* casa, techo y chimenea */}
      <path d="M90 190 240 78l150 112v182H90Z" fill="url(#house)" />
      <path
        d="M70 200 240 70l170 130"
        fill="none"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-kraft"
      />
      <rect x="320" y="96" width="30" height="56" rx="4" className="fill-navy-600" />

      {/* ventana */}
      <rect x="292" y="210" width="62" height="56" rx="6" className="fill-cream" opacity=".9" />
      <path d="M323 210v56M292 238h62" strokeWidth="5" className="stroke-navy-600" />

      {/* puerta abierta con luz y felpudo */}
      <rect x="160" y="226" width="76" height="146" rx="6" fill="url(#door-light)" />
      <path d="M160 226 124 238v146l36-12Z" className="fill-navy" />
      <circle cx="134" cy="312" r="4" className="fill-kraft" />
      <rect x="150" y="372" width="96" height="10" rx="5" className="fill-kraft-600" />

      {boxes.map((b) => (
        <PackedBox key={`${b.x}-${b.y}`} {...b} />
      ))}
      <text
        x="310"
        y="350"
        textAnchor="middle"
        fontWeight="700"
        fontSize="13"
        className="fill-navy font-display"
      >
        FRÁGIL
      </text>

      {/* llave */}
      <g
        transform="translate(70 290) rotate(-20)"
        className="stroke-cream"
        strokeWidth="7"
        fill="none"
      >
        <circle cx="0" cy="0" r="16" />
        <path d="M15 4h46M48 4v12M58 4v9" strokeLinecap="round" />
      </g>
    </svg>
  )
}

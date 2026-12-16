// Ilustración propia: casa nueva con la puerta abierta y cajas ya embaladas.
export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 420"
      role="img"
      aria-label="Ilustración de una casa con la puerta abierta y cajas de mudanza embaladas"
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="door-light" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#F7F1E8" />
          <stop offset="1" stopColor="#D9B48A" />
        </linearGradient>
        <linearGradient id="house" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#1D4268" />
          <stop offset="1" stopColor="#163552" />
        </linearGradient>
      </defs>

      {/* suelo */}
      <ellipse cx="240" cy="382" rx="220" ry="22" fill="#0B2035" />

      {/* casa */}
      <path d="M90 190 240 78l150 112v182H90Z" fill="url(#house)" />
      <path
        d="M70 200 240 70l170 130"
        fill="none"
        stroke="#D9B48A"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* chimenea */}
      <rect x="320" y="96" width="30" height="56" rx="4" fill="#1D4268" />
      {/* ventana */}
      <rect x="292" y="210" width="62" height="56" rx="6" fill="#F7F1E8" opacity=".9" />
      <path d="M323 210v56M292 238h62" stroke="#1D4268" strokeWidth="5" />
      {/* puerta abierta con luz */}
      <rect x="160" y="226" width="76" height="146" rx="6" fill="url(#door-light)" />
      <path d="M160 226 124 238v146l36-12Z" fill="#0F2A44" />
      <circle cx="134" cy="312" r="4" fill="#D9B48A" />
      {/* felpudo */}
      <rect x="150" y="372" width="96" height="10" rx="5" fill="#A87A4B" />

      {/* cajas */}
      <g>
        <rect x="262" y="300" width="96" height="74" rx="6" fill="#D9B48A" />
        <rect x="262" y="300" width="96" height="14" rx="4" fill="#C9A274" />
        <rect x="301" y="300" width="18" height="74" fill="#F7F1E8" opacity=".75" />
        <rect x="372" y="318" width="72" height="56" rx="6" fill="#C9A274" />
        <rect x="372" y="318" width="72" height="11" rx="4" fill="#B88F60" />
        <rect x="400" y="318" width="16" height="56" fill="#F7F1E8" opacity=".7" />
        <rect x="282" y="244" width="66" height="56" rx="6" fill="#E2C39D" />
        <rect x="282" y="244" width="66" height="11" rx="4" fill="#D9B48A" />
        <rect x="307" y="244" width="16" height="56" fill="#F7F1E8" opacity=".75" />
        <text
          x="310"
          y="350"
          textAnchor="middle"
          fontFamily="Sora Variable, sans-serif"
          fontWeight="700"
          fontSize="13"
          fill="#0F2A44"
        >
          FRÁGIL
        </text>
      </g>

      {/* llave */}
      <g transform="translate(70 290) rotate(-20)">
        <circle cx="0" cy="0" r="16" fill="none" stroke="#F7F1E8" strokeWidth="7" />
        <path d="M15 4h46M48 4v12M58 4v9" stroke="#F7F1E8" strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  )
}

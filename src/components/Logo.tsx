export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 64 64" aria-hidden className="size-9 shrink-0">
        <rect width="64" height="64" rx="16" fill="#D9B48A" />
        <path d="M14 30 32 15l18 15v19a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3Z" fill="#F7F1E8" />
        <path d="M26 52V38h12v14" fill="#0F2A44" />
        <path
          d="M14 30 32 15l18 15"
          fill="none"
          stroke="#0F2A44"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-xl leading-none font-bold tracking-tight">
        Mudanzas <span className="text-kraft">Nido</span>
      </span>
    </span>
  )
}

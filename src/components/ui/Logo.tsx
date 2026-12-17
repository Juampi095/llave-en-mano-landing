import { site } from '../../content/site'
import { cn } from '../../lib/cn'

/** Isotipo (casa) + logotipo. Colores desde los tokens del tema. */
export function Logo({ className }: { className?: string }) {
  const { lead, accent, descriptor } = site.logo
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <svg viewBox="0 0 64 64" aria-hidden className="size-8 shrink-0 sm:size-9">
        <rect width="64" height="64" rx="16" className="fill-kraft" />
        <path d="M14 30 32 15l18 15v19a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3Z" className="fill-cream" />
        <path d="M26 52V38h12v14" className="fill-navy" />
        <path
          d="M14 30 32 15l18 15"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-navy"
        />
      </svg>
      <span className="flex flex-col">
        <span className="font-display text-lg leading-none font-bold tracking-tight whitespace-nowrap sm:text-xl">
          {lead} <span className="text-kraft">{accent}</span>
        </span>
        <span className="mt-1 text-[0.65rem] leading-none font-semibold tracking-[0.2em] uppercase opacity-70">
          {descriptor}
        </span>
      </span>
    </span>
  )
}

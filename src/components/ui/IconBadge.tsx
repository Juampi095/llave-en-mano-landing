import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

const sizes = {
  md: { box: 'size-12', icon: 'size-6' },
  lg: { box: 'size-14', icon: 'size-7' },
  xl: { box: 'size-16', icon: 'size-7' },
} as const

/** Ícono sobre fondo azul noche. Se usa en beneficios, pasos y "quiénes somos". */
export function IconBadge({
  icon: Icon,
  size = 'md',
  shape = 'rounded',
  className,
  children,
}: {
  icon: LucideIcon
  size?: keyof typeof sizes
  shape?: 'rounded' | 'circle'
  className?: string
  children?: ReactNode
}) {
  return (
    <span
      className={cn(
        'bg-navy text-kraft relative flex shrink-0 items-center justify-center',
        shape === 'circle' ? 'rounded-full' : 'rounded-2xl',
        sizes[size].box,
        className,
      )}
    >
      <Icon aria-hidden className={sizes[size].icon} />
      {children}
    </span>
  )
}

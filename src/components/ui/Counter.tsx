import { useCountUp } from '../../hooks/useCountUp'

const format = (n: number) => n.toLocaleString('es-AR')

/** Número animado. Los lectores de pantalla leen siempre el valor final. */
export function Counter({
  to,
  prefix = '',
  suffix = '',
}: {
  to: number
  prefix?: string
  suffix?: string
}) {
  const { ref, value } = useCountUp<HTMLSpanElement>(to)
  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden>{`${prefix}${format(value)}${suffix}`}</span>
      <span className="sr-only">{`${prefix}${format(to)}${suffix}`}</span>
    </span>
  )
}

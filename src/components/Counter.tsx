import { useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

const DURATION = 1100
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

export function Counter({
  to,
  prefix = '',
  suffix = '',
}: {
  to: number
  prefix?: string
  suffix?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1)
      setValue(Math.round(easeOut(t) * to))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduce, to])

  // Con "reducir movimiento" mostramos el número final directamente.
  const shown = reduce && inView ? to : value
  const final = `${prefix}${to.toLocaleString('es-AR')}${suffix}`
  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden>
        {prefix}
        {shown.toLocaleString('es-AR')}
        {suffix}
      </span>
      <span className="sr-only">{final}</span>
    </span>
  )
}

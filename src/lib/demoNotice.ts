/**
 * Aviso global de "esto es una demo" (store mínimo, sin dependencias).
 * Lo disparan los canales de contacto en modo demo y lo muestra <DemoToast />.
 */
const VISIBLE_MS = 4000

let current: string | null = null
let timer: ReturnType<typeof setTimeout> | undefined
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((listener) => listener())

export function showDemoNotice(message: string) {
  current = message
  emit()
  clearTimeout(timer)
  timer = setTimeout(hideDemoNotice, VISIBLE_MS)
}

export function hideDemoNotice() {
  clearTimeout(timer)
  current = null
  emit()
}

export function subscribeDemoNotice(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const getDemoNotice = () => current

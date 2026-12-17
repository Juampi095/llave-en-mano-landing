import { useSyncExternalStore } from 'react'
import { getDemoNotice, subscribeDemoNotice } from '../lib/demoNotice'

/** Mensaje de demo visible en este momento, o null. */
export function useDemoNotice() {
  return useSyncExternalStore(subscribeDemoNotice, getDemoNotice)
}

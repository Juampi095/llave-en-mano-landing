/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WHATSAPP_NUMBER?: string
  /** 'email' activa el envío real con /api/contact; cualquier otro valor: demo. */
  readonly VITE_CONTACT_MODE?: string
}

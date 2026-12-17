import { cta } from './site'

export type ContactFieldName =
  'name' | 'phone' | 'email' | 'date' | 'from' | 'to' | 'size' | 'message'

type BaseField = {
  name: ContactFieldName
  label: string
  required?: boolean
  maxLength?: number
  placeholder?: string
  fullWidth?: boolean
}

export type ContactField =
  | (BaseField & {
      kind: 'input'
      type: 'text' | 'tel' | 'email' | 'date'
      autoComplete?: string
      minLength?: number
      minToday?: boolean
    })
  | (BaseField & { kind: 'select'; options: string[]; emptyOption: string })
  | (BaseField & { kind: 'textarea'; rows: number })

export const contactFields: ContactField[] = [
  {
    kind: 'input',
    type: 'text',
    name: 'name',
    label: 'Nombre',
    required: true,
    minLength: 2,
    maxLength: 80,
    autoComplete: 'name',
    placeholder: 'Ana Pérez',
  },
  {
    kind: 'input',
    type: 'tel',
    name: 'phone',
    label: 'Teléfono / WhatsApp',
    required: true,
    maxLength: 30,
    autoComplete: 'tel',
    placeholder: '11 2345 6789',
  },
  {
    kind: 'input',
    type: 'email',
    name: 'email',
    label: 'Email',
    maxLength: 120,
    autoComplete: 'email',
    placeholder: 'ana@email.com',
  },
  { kind: 'input', type: 'date', name: 'date', label: 'Fecha estimada', minToday: true },
  {
    kind: 'input',
    type: 'text',
    name: 'from',
    label: 'Desde (barrio o ciudad)',
    required: true,
    maxLength: 120,
    placeholder: 'Palermo, CABA',
  },
  {
    kind: 'input',
    type: 'text',
    name: 'to',
    label: 'Hacia (barrio o ciudad)',
    required: true,
    maxLength: 120,
    placeholder: 'Caballito, CABA',
  },
  {
    kind: 'select',
    name: 'size',
    label: '¿Qué tamaño tiene tu casa?',
    fullWidth: true,
    emptyOption: 'Elegí una opción',
    options: ['Monoambiente', '2 ambientes', '3 ambientes', '4 ambientes o más / casa', 'Oficina'],
  },
  {
    kind: 'textarea',
    name: 'message',
    label: 'Algo que debamos saber',
    fullWidth: true,
    rows: 3,
    maxLength: 1000,
    placeholder: 'Piano, escaleras, ascensor chico, mascotas…',
  },
]

export const contactCopy = {
  title: cta.primary,
  subtitle: 'Gratis, sin compromiso y con respuesta en el día.',
  optional: '(opcional)',
  submit: cta.primary,
  sending: 'Enviando…',
  whatsappPrompt: '¿Preferís hablar ya?',
  honeypotLabel: 'No completar',
  success: {
    title: (name: string) => `¡Listo, ${name}!`,
    text: 'Recibimos tu pedido. Te escribimos hoy mismo con tu presupuesto.',
    again: 'Enviar otro pedido',
  },
  demo: {
    note: 'Formulario de demostración: los datos no se envían a ningún lado.',
    successText:
      'Así se ve la confirmación. En la versión real, el pedido le llega al equipo y responde en el día.',
  },
  errors: {
    generic: 'No pudimos enviar tu pedido.',
    network: 'No pudimos conectarnos. Revisá tu conexión o escribinos por WhatsApp.',
  },
}

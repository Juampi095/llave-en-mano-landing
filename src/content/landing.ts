import {
  Armchair,
  BedDouble,
  Briefcase,
  Building2,
  Clock,
  FileCheck2,
  HeartHandshake,
  Home,
  KeyRound,
  MessageSquareText,
  Package,
  ShieldCheck,
  Sofa,
  Truck,
  UserRound,
  Users,
  Warehouse,
  type LucideIcon,
} from 'lucide-react'
import { site, YEARS_ACTIVE } from './site'

// Todo el texto de la landing vive acá: los componentes solo renderizan.

type IconItem = { icon: LucideIcon; title: string; text: string }

export const hero = {
  badge: `Nuevo servicio · ${site.product}`,
  titleStart: 'Te mudás sin tocar',
  titleHighlight: 'una caja.',
  leadStart: 'Nosotros embalamos, trasladamos y armamos;',
  leadEmphasis: 'vos solo abrís la puerta.',
  secondaryCta: 'Ver cómo funciona',
  illustrationLabel: 'Ilustración de una casa con la puerta abierta y cajas de mudanza embaladas',
  trust: [
    { icon: Clock, label: 'Respuesta en el día' },
    { icon: ShieldCheck, label: 'Seguro de traslado incluido' },
    { icon: FileCheck2, label: 'Precio cerrado por escrito' },
  ],
  floatingCards: [
    { caption: 'Presupuesto', text: 'Respondido hoy ✓' },
    { caption: 'Muebles', text: 'Armados en su lugar' },
  ],
} as const

export const stats = [
  { value: 500, prefix: '+', label: 'mudanzas realizadas' },
  { value: 98, suffix: '%', label: 'clientes satisfechos' },
  { value: YEARS_ACTIVE, label: 'años mudando familias' },
  { value: 0, label: 'cajas que embalás vos' },
]

export const benefits = {
  eyebrow: 'Qué incluye',
  title: 'Todo lo que cansa de una mudanza, lo hacemos nosotros',
  lead: `La ${site.product} es un servicio completo: un solo equipo se ocupa de cada paso, desde la primera caja hasta el último mueble armado.`,
  cta: 'Quiero mudarme así',
  items: [
    {
      icon: Package,
      title: 'Embalaje profesional',
      text: 'Llevamos cajas, papel, film y mantas. Embalamos todo, de la vajilla a los cuadros, y rotulamos cada caja por ambiente.',
    },
    {
      icon: Armchair,
      title: 'Desarme y armado de muebles',
      text: 'Camas, placares, mesas y escritorios: los desarmamos en tu casa actual y los dejamos armados en su lugar en la nueva.',
    },
    {
      icon: ShieldCheck,
      title: 'Seguro de traslado',
      text: 'Todo viaja asegurado de puerta a puerta. Si algo pasa, lo resolvemos nosotros, sin trámites eternos.',
    },
    {
      icon: FileCheck2,
      title: 'Precio cerrado',
      text: 'Te pasamos un presupuesto por escrito con todo incluido. El día de la mudanza no aparecen extras.',
    },
    {
      icon: UserRound,
      title: 'Un coordinador para vos',
      text: 'Una sola persona a cargo de principio a fin y un solo WhatsApp para preguntar lo que necesites.',
    },
    {
      icon: Home,
      title: 'Casa lista para vivir',
      text: 'Desembalamos en cada ambiente y nos llevamos cartones y residuos. Esa misma noche ya podés cocinar.',
    },
  ] satisfies IconItem[],
}

export const comparison = {
  eyebrow: 'La diferencia',
  title: 'Una mudanza común te deja el trabajo pesado. Esta, no.',
  lead: `Qué cambia cuando elegís la ${site.product} en lugar de un flete tradicional.`,
  caption: `Comparación entre una mudanza tradicional y la ${site.product}`,
  aspectHeader: 'Qué pasa con…',
  columns: { traditional: 'Mudanza tradicional', turnkey: site.product },
  recommended: 'Nuevo',
  cta: 'Quiero mudarme sin trabajo',
  rows: [
    {
      aspect: 'El embalaje',
      traditional: 'Lo hacés vos durante días, con cajas que conseguís',
      turnkey: 'Lo hacemos nosotros, con materiales incluidos',
    },
    {
      aspect: 'Los muebles',
      traditional: 'Los desarmás vos o pagás un armador aparte',
      turnkey: 'Los desarmamos y los dejamos armados en su lugar',
    },
    {
      aspect: 'El precio',
      traditional: 'Por hora, con extras el mismo día',
      turnkey: 'Cerrado y por escrito antes de empezar',
    },
    {
      aspect: 'La coordinación',
      traditional: 'Flete, armador y limpieza por separado',
      turnkey: 'Un coordinador y un solo WhatsApp',
    },
    {
      aspect: 'El desembalaje',
      traditional: 'Semanas viviendo entre cajas',
      turnkey: 'Cada caja abierta en su ambiente, el mismo día',
    },
    {
      aspect: 'Cartones y residuos',
      traditional: 'Quedan en tu casa nueva',
      turnkey: 'Nos los llevamos',
    },
    {
      aspect: 'Tu tiempo',
      traditional: 'Dos o tres días de trabajo pesado',
      turnkey: 'Seguís con tu día y abrís la puerta',
    },
  ],
}

export const steps = {
  eyebrow: 'Cómo funciona',
  title: 'Tres pasos y estás en tu casa nueva',
  items: [
    {
      icon: MessageSquareText,
      title: 'Pedís tu presupuesto',
      text: 'Contanos desde dónde, hacia dónde y qué llevás. Te respondemos en el día con un precio cerrado; si hace falta, lo relevamos por videollamada.',
    },
    {
      icon: Truck,
      title: 'Embalamos y trasladamos',
      text: 'El equipo llega con todos los materiales, embala, desarma lo necesario y carga. Vos seguís con tu día.',
    },
    {
      icon: KeyRound,
      title: 'Abrís la puerta',
      text: 'Te esperamos con los muebles armados y cada caja en su ambiente. Revisás todo con tu coordinador y listo.',
    },
  ] satisfies IconItem[],
}

export type MoveTone = 'navy' | 'blue' | 'kraft'
export type Photo = {
  /** URL "raw" de Unsplash tal como la da la API (con ixid); el tamaño se agrega al usarla. */
  src: string
  alt: string
  /** Autor y su perfil de Unsplash (los UTM se agregan al renderizar). */
  credit: { name: string; url: string }
}
export type Move = {
  icon: LucideIcon
  type: string
  route: string
  time: string
  boxes: number
  furniture: number
  tone: MoveTone
  photo?: Photo
}
export type Testimonial = { quote: string; name: string; detail: string; rating: number }

export const gallery = {
  eyebrow: 'Mudanzas realizadas',
  title: `Casas, deptos y oficinas que ya se mudaron con ${site.brand}`,
  lead: 'Algunas de las mudanzas llave en mano que hicimos en los últimos meses.',
  testimonialsTitle: 'Testimonios',
  featuredLabel: 'Mudanza destacada',
  details: {
    boxes: (n: number) => `${n} cajas`,
    furniture: (n: number) => `${n} muebles armados`,
  },
  photoCredit: { label: 'Foto', on: 'en', source: 'Unsplash' },
  cta: 'Quiero que mi mudanza sea la próxima',
  moves: [
    {
      icon: Building2,
      type: 'Depto 2 ambientes',
      route: 'Palermo → Caballito',
      time: '1 día',
      boxes: 38,
      furniture: 6,
      tone: 'navy',
      photo: {
        src: 'https://images.unsplash.com/photo-1730154838368-c37b1fdebcf6?ixid=M3wxMTY2MjQyfDB8MXxzZWFyY2h8MXx8bW92aW5nJTIwdHJ1Y2slMjBmdXJuaXR1cmUlMjBib3hlc3xlbnwxfDB8fHwxNzk3NTI0NTA1fDA&ixlib=rb-4.1.0',
        alt: 'Living con las cajas de la mudanza embaladas, rotuladas y listas para cargar',
        credit: { name: 'Dina Badamshina', url: 'https://unsplash.com/@dinaamazing' },
      },
    },
    {
      icon: Home,
      type: 'Casa 4 ambientes',
      route: 'Rosario → Funes',
      time: '1 día',
      boxes: 84,
      furniture: 14,
      tone: 'kraft',
      photo: {
        src: 'https://images.unsplash.com/photo-1698917414969-feade59e3343?ixid=M3wxMTY2MjQyfDB8MXxzZWFyY2h8MXx8bW92ZXJzJTIwY2FycnlpbmclMjBib3hlc3xlbnwxfDB8fHwxNzk3NTIxNDA1fDA&ixlib=rb-4.1.0',
        alt: 'Mudancero descargando muebles de un camión de mudanza estacionado en la calle',
        credit: { name: 'Egor Ivlev', url: 'https://unsplash.com/@ger46' },
      },
    },
    {
      icon: Briefcase,
      type: 'Oficina 12 puestos',
      route: 'Microcentro → Núñez',
      time: 'Fin de semana',
      boxes: 120,
      furniture: 24,
      tone: 'blue',
      photo: {
        src: 'https://images.unsplash.com/photo-1776885008664-68b2988373e6?ixid=M3wxMTY2MjQyfDB8MXxzZWFyY2h8MTV8fG1vdmVycyUyMGNhcnJ5aW5nJTIwYm94ZXN8ZW58MXwwfHx8MTc5NzUyMTQwNXww&ixlib=rb-4.1.0',
        alt: 'Equipo descargando paneles y muebles de un camión de mudanza',
        credit: { name: 'Chloë Forbes-Kindlen', url: 'https://unsplash.com/@chloeforbesk' },
      },
    },
    {
      icon: BedDouble,
      type: 'Monoambiente',
      route: 'Almagro → Villa Crespo',
      time: 'Medio día',
      boxes: 22,
      furniture: 3,
      tone: 'blue',
      photo: {
        src: 'https://images.unsplash.com/photo-1783178302436-b3e0f99bee48?ixid=M3wxMTY2MjQyfDB8MXxzZWFyY2h8MTV8fG1vdmVycyUyMGNhcnJ5aW5nJTIwc29mYXxlbnwxfDB8fHwxNzk3NTIxNjE5fDA&ixlib=rb-4.1.0',
        alt: 'Dos mudanceros trasladando una pieza de mueble por la vereda',
        credit: { name: 'Paul Yong', url: 'https://unsplash.com/@paulysj' },
      },
    },
    {
      icon: Sofa,
      type: 'Depto 3 ambientes',
      route: 'Belgrano → Vicente López',
      time: '1 día',
      boxes: 56,
      furniture: 9,
      tone: 'navy',
      photo: {
        src: 'https://images.unsplash.com/photo-1682973441491-6b41b7af1c6f?ixid=M3wxMTY2MjQyfDB8MXxzZWFyY2h8NHx8bW92ZXJzJTIwd3JhcHBpbmclMjBmdXJuaXR1cmV8ZW58MXwwfHx8MTc5NzUyMTYxOXww&ixlib=rb-4.1.0',
        alt: 'Mudancero acomodando una alfombra en el living de la casa nueva',
        credit: { name: 'Prachi Gautam', url: 'https://unsplash.com/@prachi30gautam' },
      },
    },
    {
      icon: Warehouse,
      type: 'Casa con quincho',
      route: 'Córdoba → CABA',
      time: '2 días',
      boxes: 97,
      furniture: 17,
      tone: 'kraft',
      photo: {
        src: 'https://images.unsplash.com/photo-1741156386380-0236c72eb6f9?ixid=M3wxMTY2MjQyfDB8MXxzZWFyY2h8M3x8bmV3JTIwaG9tZSUyMGtleXN8ZW58MXwwfHx8MTc5NzUyMTQwN3ww&ixlib=rb-4.1.0',
        alt: 'Mano con las llaves frente a la puerta de la casa nueva, lista para entrar',
        credit: { name: 'Jakub Żerdzicki', url: 'https://unsplash.com/@jakubzerdzicki' },
      },
    },
  ] satisfies Move[],
  testimonials: [
    {
      quote:
        'Me fui a trabajar con la casa embalada y a la noche ya estaba cenando en el depto nuevo, con la cama armada. No toqué una sola caja.',
      name: 'Carolina M.',
      detail: 'Palermo → Caballito',
      rating: 5,
    },
    {
      quote:
        'Con dos chicos chicos pensé que iba a ser un caos. El coordinador nos avisó cada paso por WhatsApp y el precio fue exactamente el del presupuesto.',
      name: 'Martín y Lucía',
      detail: 'Rosario → Funes',
      rating: 5,
    },
    {
      quote:
        'Mudamos la oficina un sábado y el lunes arrancamos a trabajar normal. Hasta dejaron los cables de los escritorios ordenados.',
      name: 'Federico R.',
      detail: 'Estudio contable, Núñez',
      rating: 5,
    },
  ] satisfies Testimonial[],
}

export const about = {
  eyebrow: 'Quiénes somos',
  title: 'Una empresa familiar que trata tus cosas como si fueran nuestras',
  paragraphs: [
    `${site.brand} nació en ${site.foundedYear} con un camión y una idea simple: que mudarse no tenga que ser la peor semana del año. ${YEARS_ACTIVE} años después seguimos siendo una empresa familiar, con el mismo cuidado en cada caja.`,
    `No tercerizamos: quienes embalan, cargan y arman tus muebles son parte de nuestro equipo y están capacitados para hacerlo. Por eso lanzamos la ${site.product}: nos hacemos cargo de todo, de punta a punta.`,
  ],
  facts: [
    { icon: Users, value: '25', label: 'personas en el equipo, todas propias' },
    { icon: Truck, value: '8', label: 'camiones con caja cerrada y GPS' },
    {
      icon: HeartHandshake,
      value: String(site.foundedYear),
      label: 'el año en que hicimos la primera mudanza',
    },
  ],
}

export const faq = {
  eyebrow: 'Preguntas frecuentes',
  title: 'Lo que todos nos preguntan antes de mudarse',
  footerStart: '¿Te quedó otra duda?',
  footerLink: 'Preguntanos por WhatsApp',
  footerEnd: 'o pedí tu presupuesto directamente.',
  items: [
    {
      q: `¿Qué incluye exactamente la ${site.product}?`,
      a: 'Materiales de embalaje, embalaje de todo el contenido, desarme y armado de muebles, carga, traslado asegurado, descarga, desembalaje en cada ambiente y retiro de cartones y residuos. Vos no tenés que preparar nada.',
    },
    {
      q: '¿Cuánto cuesta?',
      a: 'Depende del volumen, la distancia y si hay escaleras o accesos complicados. Por eso armamos un presupuesto a medida, gratis y con precio cerrado por escrito: lo que figura ahí es lo que pagás.',
    },
    {
      q: '¿Con cuánta anticipación tengo que reservar?',
      a: 'Lo ideal es dos semanas antes, sobre todo a fin de mes. Si tu mudanza es urgente, escribinos igual: muchas veces tenemos lugar en pocos días.',
    },
    {
      q: '¿Qué pasa si algo se rompe?',
      a: 'Todo viaja con seguro de traslado. Si algo se daña, lo reparamos o te lo reponemos según la póliza, y lo gestiona tu coordinador, no vos.',
    },
    {
      q: '¿Tengo que estar presente durante la mudanza?',
      a: 'No hace falta. Podés dejarnos las llaves y coordinar todo por WhatsApp. Solo te pedimos que estés al final para recorrer la casa nueva con tu coordinador.',
    },
    {
      q: '¿Hacen mudanzas al interior o fuera de CABA?',
      a: 'Sí. Trabajamos en todo el AMBA y hacemos mudanzas de larga distancia a las principales ciudades del país.',
    },
    {
      q: '¿Hay cosas que no trasladan?',
      a: 'No trasladamos materiales inflamables, armas, dinero ni plantas de gran porte sin aviso previo. Joyas y documentos importantes te recomendamos llevarlos vos.',
    },
    {
      q: '¿Cómo se paga?',
      a: 'Con una seña del 20% reservás la fecha y el resto lo abonás al terminar la mudanza. Aceptamos transferencia, tarjeta de débito y crédito.',
    },
  ],
}

export const finalCta = {
  eyebrow: 'Tu próxima mudanza',
  title: 'Tu casa nueva te espera. Del resto nos ocupamos nosotros.',
  lead: 'Completá el formulario en un minuto y te mandamos tu presupuesto hoy mismo. Sin llamadas insistentes, sin letra chica.',
  promises: [
    'Presupuesto cerrado y por escrito, en el día',
    'Embalaje, traslado y armado en un solo servicio',
    'Seguro de traslado incluido',
    'Seña del 20% para reservar tu fecha',
  ],
}

export const footer = {
  tagline: `${site.product}: embalamos, trasladamos y armamos. Vos solo abrís la puerta.`,
  contactTitle: 'Contacto',
  whatsappLabel: 'WhatsApp',
}

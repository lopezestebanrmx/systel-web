import type { SalesTopic } from '@/lib/whatsapp'

// Every customer-facing sentence of the studio part of the home page (owner, 2026-12-09).
// Rules: say what we do and what the client gets, no adjectives; no invented numbers, years,
// clients, testimonials, prices, delivery times, downloads or players. No AI video has been
// published yet: offer the service, never say we already made one.

// The hero speaks the visitor's language (owner, 2026-12-11: plan "anti-muros de texto"): short and
// jargon-free. The professional terms live in STUDIO_SERVICES.
export const STUDIO_HERO = {
  title: 'Desarrollamos y diseñamos lo que tu negocio necesita.',
  lead: 'Páginas web, sistemas, chatbots de WhatsApp y videos para tu negocio. Te mostramos avances mientras lo construimos.',
}

/** The hero's "¿Qué necesitas?": each option opens the sales WhatsApp with its own message. */
export const STUDIO_QUICK_PICK = {
  title: '¿Qué necesitas?',
  options: [
    { label: 'Página web', line: 'ventas-web' },
    { label: 'Sistema para mi negocio', line: 'ventas-sistema' },
    { label: 'Chatbot de WhatsApp', line: 'ventas-chatbot' },
    { label: 'Video para redes', line: 'ventas-videos' },
    { label: 'Otra cosa', line: 'ventas' },
  ],
} as const

/**
 * The four service cards (owner, 2026-12-11, plan "anti-muros de texto" phase 2): they absorbed the old
 * sections 03 "IA para tu negocio" and 04 "Videos con IA". What those sections said beyond the card now
 * sits in the card's `more` (<details>, closed). `id` keeps the old anchors (/#ia, /#videos) working.
 * Each card has its own WhatsApp topic.
 */
export type StudioService = {
  title: string
  text: string
  points: string[]
  line: SalesTopic
  id?: string
  more?: { summary: string; ordered?: boolean; items: string[] }
}

export const STUDIO_SERVICES: StudioService[] = [
  {
    title: 'Desarrollo de software',
    text: 'Construimos el software que tu negocio usa todos los días, a la medida de cómo trabajas.',
    points: ['Desarrollo web y landing pages', 'Software a la medida: reservas, CRM, punto de venta e inventario', 'Aplicaciones web y videojuegos para navegador'],
    line: 'ventas-desarrollo',
  },
  {
    title: 'Diseño y branding',
    text: 'Le damos a tu marca una imagen clara y la llevamos a cada pantalla y publicación.',
    points: ['Identidad visual y branding', 'Diseño UI/UX de sitios y aplicaciones', 'Diseño gráfico para redes sociales'],
    line: 'ventas-diseno',
  },
  {
    id: 'ia',
    title: 'Automatización y chatbots',
    text: 'Ponemos a la IA a hacer el trabajo repetitivo: contestar, avisar y producir contenido.',
    points: ['Chatbots para WhatsApp', 'Automatización de procesos', 'Notificaciones automáticas a clientes'],
    line: 'ventas-ia',
    more: {
      summary: 'Ver ejemplos',
      items: [
        'Un chatbot de WhatsApp que contesta las 24 horas, da precios de tu catálogo y agenda citas en tu horario.',
        'Inventario y punto de venta: piezas, ventas y corte de caja desde el celular o la computadora.',
        'Avisos automáticos por WhatsApp: estado del pedido, citas y pendientes, sin escribirlos a mano.',
        'Textos e imágenes para tus redes y tu sitio, hechos con IA a partir de lo que vendes.',
      ],
    },
  },
  {
    id: 'videos',
    title: 'Producción de contenido',
    text: 'Producimos videos con IA para tu marca, listos para publicar en tus redes.',
    points: ['Reels', 'Spots publicitarios', 'Videos de producto'],
    line: 'ventas-videos',
    more: {
      summary: 'Cómo pedir tu video',
      ordered: true,
      items: [
        'Nos escribes por WhatsApp qué quieres comunicar y dónde lo vas a publicar.',
        'Te proponemos la idea y el guion antes de producir.',
        'Lo producimos y te lo enviamos listo para publicar.',
      ],
    },
  },
]

/**
 * FixFlow, the main product. Owner, 2026-12-09: describe the project and what it does, in third
 * person; never "nuestro" or "con el que atendemos a nuestros clientes". The chat comes from
 * src/content/chatCase.ts, word for word.
 */
export const FIXFLOW = {
  intro:
    'Atiende a los clientes del taller por WhatsApp de principio a fin. La misma idea sirve para cualquier negocio que atiende, cotiza y agenda por chat.',
  text: 'Su asistente de WhatsApp contesta a los clientes del taller, cotiza con los precios de su catálogo, agenda visitas y da seguimiento a cada reparación.',
}

/** The R5 video, first thing in the hero (owner, 2026-12-11). Transcript = the approved script, word for word. */
export const R5_VIDEO = {
  label: 'Video: R5, el asistente de Systel, cuenta lo que hace un asistente en tu negocio',
  note: 'Animación con datos de ejemplo.',
  transcript: [
    'Hola, soy R5.',
    '¿Tu negocio contesta a las dos de la mañana? Yo sí.',
    'Respondo a tus clientes al momento, de día o de noche.',
    'Explico tus servicios, precios y horarios, sin que tengas que repetirlo cien veces.',
    'Agendo citas, y guardo los datos de cada cliente.',
    'Y cuando hace falta una persona, te paso la conversación.',
    'Soy el asistente de la web de Systel. ¿Quieres uno así en tu negocio? Escríbenos.',
  ],
}

/**
 * "La misma idea, para otros negocios" as a picker (owner, 2026-12-11, phase 2): one <details> per
 * business, medical offices first and open (owner priority since 2026-12-09), barbershop last. Each one
 * opens the sales WhatsApp with a message that names the business.
 */
export const FIXFLOW_IDEAS = {
  title: 'La misma idea, para otros negocios',
  intro: 'Un asistente que contesta, cotiza y agenda por WhatsApp se adapta a cualquier negocio que atiende por chat.',
  question: '¿Qué negocio tienes?',
  businesses: [
    {
      key: 'consultorio',
      title: 'Consultorio médico',
      points: [
        'Agenda y confirma citas en los horarios libres del consultorio',
        'Manda recordatorios antes de la consulta',
        'Contesta dudas sobre horarios y costos',
      ],
      line: 'ventas-consultorio',
    },
    {
      key: 'inmobiliaria',
      title: 'Bienes raíces',
      points: ['Contesta por cada propiedad', 'Filtra por zona y presupuesto', 'Agenda visitas'],
      line: 'ventas-inmobiliaria',
    },
    {
      key: 'taller',
      title: 'Taller mecánico',
      points: ['Cotiza servicios y refacciones', 'Agenda la cita', 'Avisa al cliente cuando su auto está listo'],
      line: 'ventas-taller',
    },
    {
      key: 'barberia',
      title: 'Barbería',
      points: ['Agenda cortes en los horarios libres de cada barbero', 'Manda recordatorios antes de la cita'],
      line: 'ventas-barberia',
    },
    {
      key: 'otro',
      title: 'Otro negocio',
      points: ['Estéticas, escuelas, restaurantes…', 'Si tu negocio atiende por WhatsApp, la idea se adapta'],
      line: 'ventas-chatbot',
    },
  ],
} as const satisfies {
  title: string
  intro: string
  question: string
  businesses: readonly { key: string; title: string; points: readonly string[]; line: SalesTopic }[]
}

export const PROCESS = [
  {
    title: 'Platicamos por WhatsApp',
    text: 'Nos cuentas qué necesitas, para qué lo quieres y cómo trabajas hoy.',
  },
  {
    title: 'Te enviamos una propuesta',
    text: 'Qué vamos a hacer, cómo y en qué orden, para que decidas con todo claro.',
  },
  {
    title: 'Desarrollamos con avances',
    text: 'Te mostramos avances durante el proyecto para que lo pruebes y nos digas qué ajustar.',
  },
  {
    title: 'Entrega y soporte',
    text: 'Te entregamos el proyecto funcionando y te acompañamos después de la entrega.',
  },
]

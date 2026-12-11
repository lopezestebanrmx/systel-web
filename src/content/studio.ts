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

export const STUDIO_SERVICES = [
  {
    title: 'Desarrollo de software',
    text: 'Construimos el software que tu negocio usa todos los días, a la medida de cómo trabajas.',
    points: ['Desarrollo web y landing pages', 'Software a la medida: reservas, CRM, punto de venta e inventario', 'Aplicaciones web y videojuegos para navegador'],
  },
  {
    title: 'Diseño y branding',
    text: 'Le damos a tu marca una imagen clara y la llevamos a cada pantalla y publicación.',
    points: ['Identidad visual y branding', 'Diseño UI/UX de sitios y aplicaciones', 'Diseño gráfico para redes sociales'],
  },
  {
    title: 'Automatización y chatbots',
    text: 'Ponemos a la IA a hacer el trabajo repetitivo: contestar, avisar y producir contenido.',
    points: ['Chatbots para WhatsApp', 'Automatización de procesos', 'Notificaciones automáticas a clientes'],
  },
  {
    title: 'Producción de contenido',
    text: 'Producimos videos con IA para tu marca, listos para publicar en tus redes.',
    points: ['Reels', 'Spots publicitarios', 'Videos de producto'],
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

/** The same idea (an assistant that answers, quotes and books on WhatsApp) in other businesses. */
/**
 * The R5 story video (Products, between the FixFlow card and "otros negocios"). Files in public/video
 * (`npm run video`); the transcript matches the approved script and r5-asistente.vtt word for word.
 */
export const R5_VIDEO = {
  label: 'Video · Asistente R5',
  title: 'Lo que hace un asistente integrado',
  text: 'R5 cuenta en menos de 30 segundos lo que puede hacer un asistente en tu negocio.',
  points: [
    'Contesta al momento, de día o de noche',
    'Explica tus servicios, precios y horarios',
    'Agenda citas y guarda los datos de cada cliente',
    'Te pasa la conversación cuando hace falta una persona',
  ],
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

export const FIXFLOW_IDEAS = {
  title: 'La misma idea, para otros negocios',
  intro: 'Un asistente que contesta, cotiza y agenda por WhatsApp se adapta a cualquier negocio que atiende a sus clientes por chat. Algunos ejemplos:',
  /** First and largest (owner, 2026-12-09): medical offices get priority. */
  featured: {
    title: 'Consultorios médicos',
    text: 'El asistente atiende a los pacientes por WhatsApp a cualquier hora, para que el consultorio no pierda citas por no contestar a tiempo.',
    points: [
      'Agenda y confirma citas en los horarios libres del consultorio',
      'Manda recordatorios antes de la consulta',
      'Contesta dudas sobre horarios y costos',
    ],
  },
  /** In this order; the barbershop stays last (owner, 2026-12-09). */
  items: [
    {
      title: 'Bienes raíces',
      text: 'Contesta por cada propiedad, filtra por zona y presupuesto y agenda visitas.',
    },
    {
      title: 'Talleres mecánicos',
      text: 'Cotiza servicios y refacciones, agenda la cita y avisa al cliente cuando su auto está listo.',
    },
    {
      title: 'Barberías',
      text: 'Agenda cortes en los horarios libres de cada barbero y manda recordatorios antes de la cita.',
    },
  ],
  more: 'Entre otros: estéticas, escuelas o restaurantes. Si tu negocio atiende por WhatsApp, la idea se adapta.',
}

export const AI_FOR_BUSINESS = {
  intro: 'Bots, automatización y contenido con IA para talleres, comercios y pymes de Monterrey.',
  examples: [
    {
      title: 'Chatbot de WhatsApp que cotiza y agenda',
      text: 'Contesta a tus clientes las 24 horas, les da precios de tu catálogo y agenda citas dentro de tu horario.',
    },
    {
      title: 'Inventario y punto de venta',
      text: 'Controla piezas, ventas y corte de caja desde el celular o la computadora.',
    },
    {
      title: 'Avisos y recordatorios automáticos',
      text: 'Tus clientes reciben por WhatsApp el estado de su pedido, sus citas y lo que tienen pendiente, sin que nadie lo escriba a mano.',
    },
    {
      title: 'Contenido con IA',
      text: 'Textos e imágenes para tus redes y tu sitio, hechos con IA a partir de lo que vendes.',
    },
  ],
}

export const AI_VIDEOS = {
  intro: 'Producimos videos con IA para tu marca: spots publicitarios, reels y videos de producto.',
  kinds: [
    { title: 'Spots publicitarios', text: 'Un mensaje directo para promocionar tu negocio, una oferta o un servicio.' },
    { title: 'Reels', text: 'Videos verticales para Instagram, Facebook y TikTok.' },
    { title: 'Videos de producto', text: 'Muestra qué hace tu producto y por qué conviene.' },
  ],
  howTo: [
    'Nos escribes por WhatsApp qué quieres comunicar y dónde lo vas a publicar.',
    'Te proponemos la idea y el guion antes de producir.',
    'Lo producimos y te lo enviamos listo para publicar.',
  ],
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

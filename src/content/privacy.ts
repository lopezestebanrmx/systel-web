// Short notice for the website only (owner's text, 2026-11-03). It names the owner
// as the responsible party (needed for Meta's business verification, owner,
// 2026-12-08) but no address: the full notice is shared on WhatsApp before a visit.
// With CHAT_URL set (the Recepción chat bot), the second section describes what the chat keeps
// instead of "no data collected"; retention is 12 months (decided 2026-12-10, repo asistente).
import { CHAT_URL, CONTACT_EMAIL, LEGAL_NAME, OWNER_LEGAL_NAME } from '@/site'

/** Set to the day the chat goes live, together with CHAT_URL. */
const CHAT_PRIVACY_UPDATED = '14 de diciembre de 2026'

if (CHAT_URL && CHAT_PRIVACY_UPDATED.startsWith('PENDIENTE')) {
  throw new Error('CHAT_URL is set: put the date the chat goes live in CHAT_PRIVACY_UPDATED')
}

export const PRIVACY_UPDATED = CHAT_URL ? CHAT_PRIVACY_UPDATED : '9 de diciembre de 2026'

const NO_DATA = {
  title: 'Este sitio no recopila datos personales',
  paragraphs: [
    `El sitio web de ${LEGAL_NAME} es informativo. No tiene formularios, no usa cookies, no tiene herramientas de analítica y no carga servicios de terceros. Navegarlo no nos da ningún dato tuyo.`,
  ],
}

const CHAT_SECTIONS = [
  {
    title: 'Qué datos recopila este sitio',
    paragraphs: [
      `El sitio no usa cookies ni herramientas de analítica. Lo único que guarda datos es el chat del sitio, R5.0, un asistente automático con inteligencia artificial, y solo si escribes en él.`,
      'Guardamos lo que escribes en el chat para contestarte y para revisar que el asistente responda bien. Si nos das tu nombre y tu número de WhatsApp y aceptas que los guardemos, los usamos solo para contactarte sobre tu proyecto.',
      'Mientras tienes abierta la pestaña, tu navegador guarda la conversación para que puedas continuarla si cambias de página. No es una cookie y se borra al cerrar la pestaña. Si silencias a R5.0, tu navegador recuerda solo esa preferencia, sin ningún dato tuyo.',
      'Por favor no escribas en el chat datos sensibles, como información de salud, datos bancarios o contraseñas.',
    ],
  },
  {
    title: 'Quién procesa tus datos y cuánto tiempo los guardamos',
    paragraphs: [
      'Las respuestas del chat las genera Claude, un modelo de inteligencia artificial de Anthropic, y las conversaciones se guardan con proveedores de hospedaje y base de datos (Vercel y Neon). Estos proveedores pueden estar fuera de México y solo tratan los datos para prestarnos el servicio.',
      'Guardamos las conversaciones y los datos de contacto hasta 12 meses; después se borran automáticamente. Puedes pedir que se borren antes.',
    ],
  },
]

export const PRIVACY_SECTIONS = [
  {
    title: 'Responsable',
    paragraphs: [
      `${LEGAL_NAME} es un nombre comercial de ${OWNER_LEGAL_NAME} (razón social), responsable del tratamiento de tus datos personales.`,
    ],
  },
  ...(CHAT_URL ? CHAT_SECTIONS : [NO_DATA]),
  {
    title: 'El contacto es por WhatsApp o Messenger',
    paragraphs: [
      'Los botones del sitio abren WhatsApp con un mensaje listo para enviar, o Messenger (operado por Meta). Tú decides si nos escribes.',
      'Si contratas un servicio, antes de la visita te compartimos por WhatsApp nuestro aviso de privacidad completo.',
    ],
  },
  {
    title: 'Dudas y derechos ARCO',
    paragraphs: [
      `Para cualquier duda sobre tus datos, ${CHAT_URL ? 'para pedir que borremos una conversación del chat, ' : ''}o para ejercer tus derechos de acceso, rectificación, cancelación u oposición (ARCO), escríbenos a ${CONTACT_EMAIL}.`,
    ],
  },
]

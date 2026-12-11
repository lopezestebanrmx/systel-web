import { SALES_WHATSAPP_NUMBER, WHATSAPP_NUMBER } from '@/site'

/**
 * Prefilled first message per section, so the chat (and FixFlow's inbox) shows where the customer came from.
 * The fault-specific ones (QuickPick on /reparacion) end with "Mi celular es: " so the customer only adds the model.
 */
export const WA_MESSAGES = {
  reparacion: 'Hola Systel, quiero cotizar una reparación',
  'reparacion-pantalla': 'Hola Systel, quiero cotizar el cambio de pantalla. Mi celular es: ',
  'reparacion-bateria': 'Hola Systel, quiero cotizar el cambio de batería. Mi celular es: ',
  'reparacion-carga': 'Hola Systel, mi celular no carga y quiero cotizar la reparación. Mi celular es: ',
  hardware: 'Hola Systel, quiero cotizar una computadora o una pieza',
} as const

export type WaTopic = keyof typeof WA_MESSAGES

export function waLink(topic: WaTopic): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_MESSAGES[topic])}`
}

/**
 * Studio prospects (development, design, AI, videos) go to the sales line, never to the repair bot's number.
 * Each message names what the person wants, so counting them in WhatsApp shows which button sells
 * (the site has no analytics by design): "un proyecto", "una página web", "un sistema", "un chatbot",
 * "un video", "un desarrollo", "diseño", "automatizar", "FixFlow" and,
 * from the "¿Qué negocio tienes?" picker, "consultorio", "inmobiliaria", "taller mecánico", "barbería".
 */
export const SALES_MESSAGES = {
  ventas: 'Hola, vengo del sitio de Systel y quiero cotizar un proyecto',
  'ventas-web': 'Hola, vengo del sitio de Systel y quiero cotizar una página web',
  'ventas-sistema': 'Hola, vengo del sitio de Systel y quiero cotizar un sistema para mi negocio',
  'ventas-chatbot': 'Hola, vengo del sitio de Systel y quiero cotizar un chatbot de WhatsApp',
  'ventas-desarrollo': 'Hola, vengo del sitio de Systel y quiero cotizar un desarrollo (página web o sistema)',
  'ventas-diseno': 'Hola, vengo del sitio de Systel y quiero cotizar diseño para mi marca',
  'ventas-ia': 'Hola, vengo del sitio de Systel y quiero automatizar mi negocio',
  'ventas-consultorio': 'Hola, vengo del sitio de Systel y quiero un chatbot de WhatsApp para mi consultorio',
  'ventas-inmobiliaria': 'Hola, vengo del sitio de Systel y quiero un chatbot de WhatsApp para mi inmobiliaria',
  'ventas-taller': 'Hola, vengo del sitio de Systel y quiero un chatbot de WhatsApp para mi taller mecánico',
  'ventas-barberia': 'Hola, vengo del sitio de Systel y quiero un chatbot de WhatsApp para mi barbería',
  'ventas-fixflow': 'Hola, vengo del sitio de Systel y quiero información de FixFlow',
  'ventas-videos': 'Hola, vengo del sitio de Systel y quiero cotizar un video para mis redes',
} as const

export type SalesTopic = keyof typeof SALES_MESSAGES

export function salesLink(topic: SalesTopic = 'ventas'): string {
  return `https://wa.me/${SALES_WHATSAPP_NUMBER}?text=${encodeURIComponent(SALES_MESSAGES[topic])}`
}

/** A button's line: a repair topic on Systel's number, or a 'ventas…' topic on the sales number. */
export type WaLine = WaTopic | SalesTopic

const isSales = (line: WaLine): line is SalesTopic => line in SALES_MESSAGES

export const waHref = (line: WaLine): string => (isSales(line) ? salesLink(line) : waLink(line))

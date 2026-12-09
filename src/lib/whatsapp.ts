import { SALES_WHATSAPP_NUMBER, WHATSAPP_NUMBER } from '@/site'

/** Prefilled first message per section, so the chat (and FixFlow's inbox) shows where the customer came from. */
export const WA_MESSAGES = {
  reparacion: 'Hola Systel, quiero cotizar una reparación',
  hardware: 'Hola Systel, quiero cotizar una computadora o una pieza',
} as const

export type WaTopic = keyof typeof WA_MESSAGES

export function waLink(topic: WaTopic): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_MESSAGES[topic])}`
}

/** Studio prospects (development, design, AI, videos) go to the sales line, never to the repair bot's number. */
export const SALES_MESSAGES = {
  ventas: 'Hola, vengo del sitio de Systel y quiero platicarles de un proyecto',
  'ventas-ia': 'Hola, vengo del sitio de Systel y me interesa el software/IA para mi negocio',
  'ventas-fixflow': 'Hola, vengo del sitio de Systel y quiero información de FixFlow',
  'ventas-videos': 'Hola, vengo del sitio de Systel y me interesa un video con IA',
} as const

export type SalesTopic = keyof typeof SALES_MESSAGES

export function salesLink(topic: SalesTopic = 'ventas'): string {
  return `https://wa.me/${SALES_WHATSAPP_NUMBER}?text=${encodeURIComponent(SALES_MESSAGES[topic])}`
}

/** A button's line: a repair topic on Systel's number, or a 'ventas…' topic on the sales number. */
export type WaLine = WaTopic | SalesTopic

const isSales = (line: WaLine): line is SalesTopic => line in SALES_MESSAGES

export const waHref = (line: WaLine): string => (isSales(line) ? salesLink(line) : waLink(line))

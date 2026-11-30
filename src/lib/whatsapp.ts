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

/** Software and AI prospects go to the sales line, never to the repair bot's number. */
export const SALES_MESSAGE = 'Hola, vengo del sitio de Systel y me interesa el software/IA para mi negocio'

export function salesLink(): string {
  return `https://wa.me/${SALES_WHATSAPP_NUMBER}?text=${encodeURIComponent(SALES_MESSAGE)}`
}

/** A button's line: a repair topic on Systel's number, or 'ventas' on the sales number. */
export type WaLine = WaTopic | 'ventas'

export const waHref = (line: WaLine): string => (line === 'ventas' ? salesLink() : waLink(line))

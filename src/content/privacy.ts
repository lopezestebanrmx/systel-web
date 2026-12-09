// Short notice for the website only (owner's text, 2026-11-03). It names the owner
// as the responsible party (needed for Meta's business verification, owner,
// 2026-12-08) but no address: the full notice is shared on WhatsApp before a visit.
import { CONTACT_EMAIL, LEGAL_NAME, OWNER_LEGAL_NAME } from '@/site'

export const PRIVACY_UPDATED = '9 de diciembre de 2026'

export const PRIVACY_SECTIONS = [
  {
    title: 'Responsable',
    paragraphs: [
      `${LEGAL_NAME} es un nombre comercial de ${OWNER_LEGAL_NAME} (razón social), responsable del tratamiento de tus datos personales.`,
    ],
  },
  {
    title: 'Este sitio no recopila datos personales',
    paragraphs: [
      `El sitio web de ${LEGAL_NAME} es informativo. No tiene formularios, no usa cookies, no tiene herramientas de analítica y no carga servicios de terceros. Navegarlo no nos da ningún dato tuyo.`,
    ],
  },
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
      `Para cualquier duda sobre tus datos, o para ejercer tus derechos de acceso, rectificación, cancelación u oposición (ARCO), escríbenos a ${CONTACT_EMAIL}.`,
    ],
  },
]

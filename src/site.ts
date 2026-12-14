// Business facts and SEO data in one place. vite.config.ts imports this file
// to build each page's <head>, robots.txt and sitemap.xml, so it must stay
// free of imports.

/** Public origin, no trailing slash. Change it here when the own domain arrives. */
export const SITE_URL = 'https://systelmty.com'

export const BRAND = 'Systel'
/** Name in the schema and the legal text. Never "Systel MX". */
export const LEGAL_NAME = 'Systel MTY'
/**
 * Owner's legal name (persona física), written exactly as in the Meta business
 * verification form, which requires it on the site (owner, 2026-12-08).
 */
export const OWNER_LEGAL_NAME = 'Esteban Rafael de Jesus Lopez Ojeda'
export const TAGLINE = 'Desarrollo, diseño e IA en Monterrey'
/** The repair line's tagline, now an extra service at the end of the home page. */
export const REPAIR_TAGLINE = 'Reparación de celulares a domicilio en Monterrey'

export const WHATSAPP_NUMBER = '522298519108'
export const WHATSAPP_DISPLAY = '+52 229 851 9108'
/**
 * Sales line for software, AI and FixFlow (owner, 2026-11-30): a personal WhatsApp that takes no
 * regular calls. Software prospects never go to WHATSAPP_NUMBER, where FixFlow's repair bot answers.
 */
export const SALES_WHATSAPP_NUMBER = '528126682431'
export const FACEBOOK_URL = 'https://www.facebook.com/systelmty/'
/** Plain m.me link to the same Facebook page (owner, 2026-12-09): no Meta widget or script, the CSP allows only 'self'. */
export const MESSENGER_URL = 'https://m.me/systelmty'
/** null until the account is ready; the footer shows it as pending. */
export const INSTAGRAM_URL: string | null = 'https://www.instagram.com/systelmty/'
/** Google Business Profile (service-area business, no address shown). */
export const GOOGLE_PROFILE_URL = 'https://share.google/wL2yYKRBTq6BQGRHX'
/** FixFlow's public landing (a Systel product): the only link to it, the Productos button "Conoce FixFlow". */
export const FIXFLOW_URL = 'https://fixflow-two-amber.vercel.app'
/** El Magic, our own browser game (v1.0): linked only from /proyectos. */
export const ELMAGIC_URL = 'https://elmagicgame.com'
/** The free AI workshop sign-up form; null until it exists, so its button stays hidden. */
export const AI_WORKSHOP_URL: string | null = null
/**
 * Origin of the Recepción, Systel's chat bot (separate repo `asistente`), e.g.
 * 'https://asistente.systelmty.com'. null = no chat: no script on any page and the privacy notice
 * keeps saying the site collects nothing. Turning it on also needs that origin in vercel.json's
 * connect-src (the build checks it) and the date in CHAT_PRIVACY_UPDATED (src/content/privacy.ts).
 */
export const CHAT_URL: string | null = 'https://asistente.systelmty.com'
export const CONTACT_EMAIL = 'systel.ventas@gmail.com'

export const HOURS_LABEL = 'Lunes a sábado, 10:00 a 19:00'

/** Where the $300 review already includes the trip. */
export const ZONES_INCLUDED = ['Monterrey (excepto Cumbres)', 'Guadalupe', 'San Nicolás', 'San Pedro']
/** Reached with a trip cost agreed on WhatsApp. */
export const ZONES_NEGOTIATED = ['Santa Catarina', 'Cumbres', 'García']
/** Official city names for schema.org areaServed. */
const AREA_SERVED = ['Monterrey', 'Guadalupe', 'San Nicolás de los Garza', 'San Pedro Garza García']

export const OG_IMAGE = '/og-systel.png'

export type PageId = 'home' | 'repair' | 'projects' | 'privacy'

export const PAGES: Record<PageId, { path: string; title: string; description: string }> = {
  home: {
    path: '/',
    title: `${BRAND} · ${TAGLINE}`,
    description:
      'Estudio de desarrollo de software y diseño en Monterrey: desarrollo web, software a la medida, branding y diseño UI/UX, chatbots de WhatsApp con IA y videos con IA. También reparamos celulares a domicilio.',
  },
  repair: {
    path: '/reparacion',
    title: `${REPAIR_TAGLINE} · ${BRAND}`,
    description:
      'Reparamos tu celular en tu casa u oficina, frente a ti, y pagas al final. Monterrey, Guadalupe, San Nicolás y San Pedro. Cotiza por WhatsApp.',
  },
  projects: {
    path: '/proyectos',
    title: `Proyectos · ${BRAND}`,
    description: 'Productos que hicimos en Systel: FixFlow para talleres de reparación, el juego El Magic y la botonera en la nube Bottom Force.',
  },
  privacy: {
    path: '/aviso-de-privacidad',
    title: `Aviso de privacidad · ${LEGAL_NAME}`,
    description: 'Este sitio no recopila datos personales. Así cuidamos tu información cuando nos escribes por WhatsApp o Messenger.',
  },
}

/** schema.org ProfessionalService (a LocalBusiness) as a service-area business: no address on purpose. */
export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#negocio`,
    name: LEGAL_NAME,
    legalName: OWNER_LEGAL_NAME,
    alternateName: BRAND,
    description: PAGES.home.description,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/brand/systel-isotipo.svg`,
    image: `${SITE_URL}${OG_IMAGE}`,
    telephone: `+${WHATSAPP_NUMBER}`,
    email: CONTACT_EMAIL,
    sameAs: [FACEBOOK_URL, ...(INSTAGRAM_URL ? [INSTAGRAM_URL] : []), GOOGLE_PROFILE_URL],
    areaServed: AREA_SERVED.map((name) => ({
      '@type': 'City',
      name,
      containedInPlace: { '@type': 'State', name: 'Nuevo León' },
    })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
  }
}

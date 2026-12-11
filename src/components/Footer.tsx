import { CONTACT_EMAIL, FACEBOOK_URL, GOOGLE_PROFILE_URL, INSTAGRAM_URL, LEGAL_NAME, MESSENGER_URL, TAGLINE } from '@/site'
import { salesLink } from '@/lib/whatsapp'
import { FacebookIcon, GoogleIcon, InstagramIcon, MessengerIcon, WhatsAppIcon } from './BrandIcons'
import { Pending } from './Pending'

// Root-relative so they also work from the inner pages.
const EXPLORE = [
  ['/#servicios', 'Qué hacemos'],
  ['/#productos', 'Productos'],
  ['/#ia', 'Automatización y chatbots'],
  ['/#videos', 'Producción de contenido'],
  ['/proyectos', 'Otros proyectos'],
  ['/reparacion', 'Reparación de celulares'],
] as const

/**
 * Shared by every page and about the studio (owner, 2026-12-11): its contact is the sales line and the
 * socials. The repair contact (Systel's WhatsApp number and visit hours) lives at the end of /reparacion,
 * in FinalCta; the footer only links to that page.
 */
export function Footer() {
  const link = 'inline-flex min-h-11 items-center gap-3 hover:text-accent'
  // On phones, extra room at the bottom for the fixed WhatsApp bar (FloatingWhatsApp).
  return (
    <footer className="border-t border-line bg-page pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="grid content-start gap-4">
          <img src="/brand/systel-firma-claro.svg" alt="Systel MTY" width={179} height={48} className="h-12 w-auto justify-self-start" />
          <p className="max-w-sm text-muted">{TAGLINE}: desarrollo web, software a la medida, branding y diseño UI/UX, chatbots con IA y producción de videos con IA.</p>
        </div>
        <div className="grid content-start gap-2">
          <h2 className="label-mono text-muted">Contacto</h2>
          <ul className="grid">
            <li>
              {/* Studio projects: the sales line. */}
              <a href={salesLink()} target="_blank" rel="noopener" className={link}>
                <WhatsAppIcon className="size-5 text-accent" />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={MESSENGER_URL} target="_blank" rel="noopener" className={link}>
                <MessengerIcon className="size-5 text-accent" />
                Messenger
              </a>
            </li>
            <li>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener" className={link}>
                <FacebookIcon className="size-5 text-accent" />
                Facebook
              </a>
            </li>
            <li>
              {INSTAGRAM_URL ? (
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className={link}>
                  <InstagramIcon className="size-5 text-accent" />
                  Instagram
                </a>
              ) : (
                <span className="inline-flex min-h-11 items-center gap-3 text-muted">
                  <InstagramIcon className="size-5" />
                  Instagram <Pending what="usuario de Instagram" />
                </span>
              )}
            </li>
            <li>
              <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener" className={link}>
                <GoogleIcon className="size-5 text-accent" />
                Google
              </a>
            </li>
          </ul>
        </div>
        <div className="grid content-start gap-2">
          <h2 className="label-mono text-muted">Explora</h2>
          <ul className="grid">
            {EXPLORE.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="inline-flex min-h-11 items-center hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-line px-4 pt-6 text-sm text-muted sm:flex-row sm:justify-between sm:px-6">
        <p>
          {/* The owner's legal name lives on /aviso-de-privacidad only (owner, 2026-12-09), not on every page. */}
          © {new Date().getFullYear()} {LEGAL_NAME}
        </p>
        <p className="flex flex-wrap gap-x-6 gap-y-1">
          <a href="/aviso-de-privacidad" className="underline underline-offset-4 hover:text-ink">
            Aviso de privacidad
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4 hover:text-ink">
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </footer>
  )
}

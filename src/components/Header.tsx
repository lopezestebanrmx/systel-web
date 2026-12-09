import { WhatsAppButton } from './WhatsAppButton'

// Root-relative so they also work from /proyectos and /aviso-de-privacidad.
const NAV = [
  ['/#servicios', 'Qué hacemos'],
  ['/#productos', 'Productos'],
  ['/#ia', 'IA'],
  ['/#videos', 'Videos'],
  ['/#reparacion', 'Reparación'],
] as const

/** Sticky top bar. Section links show from lg up; on phones the page is one scroll and the CTA stays visible. */
export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-page/90 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="/" className="shrink-0" aria-label="Systel, inicio">
          {/* Light-background variant: dark wordmark, cobalto "MTY". */}
          <img src="/brand/systel-firma-claro.svg" alt="" width={149} height={40} className="h-9 w-auto sm:h-10" />
        </a>
        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex gap-6 text-sm font-semibold text-muted">
            {NAV.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {/* The studio's sales line; repairs have their own buttons in the "Servicio extra" block. */}
        <WhatsAppButton topic="ventas" size="sm">
          Hablemos<span className="hidden sm:inline"> por WhatsApp</span>
        </WhatsAppButton>
      </div>
    </header>
  )
}

import { ArrowLeft } from 'lucide-react'
import { WhatsAppButton } from './WhatsAppButton'

// Root-relative so they also work from the inner pages.
const STUDIO_NAV = [
  ['/#servicios', 'Qué hacemos'],
  ['/#productos', 'Productos'],
  ['/#ia', 'IA'],
  ['/#videos', 'Videos'],
  ['/reparacion', 'Reparación'],
] as const

const REPAIR_NAV = [
  ['/reparacion#reparacion', 'Servicios'],
  ['/reparacion#como-funciona', 'Cómo funciona'],
  ['/reparacion#zonas', 'Zonas'],
  ['/reparacion#garantia', 'Garantía'],
  ['/reparacion#preguntas', 'Preguntas'],
] as const

/**
 * Sticky top bar. Section links show from lg up; on phones the page is one scroll and the CTA stays visible.
 * variant 'repair' (/reparacion): repair links, a way back to the home and Systel's repair WhatsApp, never the sales line.
 */
export function Header({ variant = 'studio' }: { variant?: 'studio' | 'repair' }) {
  const repair = variant === 'repair'
  const nav = repair ? REPAIR_NAV : STUDIO_NAV
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-page/90 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex shrink-0 items-center gap-4">
          <a href="/" className="shrink-0" aria-label="Systel, inicio">
            {/* Light-background variant: dark wordmark, cobalto "MTY". */}
            <img src="/brand/systel-firma-claro.svg" alt="" width={149} height={40} className="h-9 w-auto sm:h-10" />
          </a>
          {repair && (
            <a href="/" className="hidden items-center gap-1.5 border-l border-line pl-4 text-sm font-semibold text-muted hover:text-accent sm:inline-flex">
              <ArrowLeft className="size-4" aria-hidden />
              Inicio
            </a>
          )}
        </div>
        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex gap-6 text-sm font-semibold text-muted">
            {nav.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {repair ? (
          <WhatsAppButton topic="reparacion" size="sm">
            Cotiza<span className="hidden sm:inline"> por WhatsApp</span>
          </WhatsAppButton>
        ) : (
          <WhatsAppButton topic="ventas" size="sm">
            Hablemos<span className="hidden sm:inline"> por WhatsApp</span>
          </WhatsAppButton>
        )}
      </div>
    </header>
  )
}

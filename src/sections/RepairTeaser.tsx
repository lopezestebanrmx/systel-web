import { ArrowRight } from 'lucide-react'
import { Section } from '@/components/Section'

/**
 * Last section of the home (owner, 2026-12-11): only the heading and a link button to /reparacion; the
 * details, photo and WhatsApp buttons live on that page. Keeps the id #reparacion so old /#reparacion
 * links still land on it.
 */
export function RepairTeaser() {
  return (
    <>
      <div aria-hidden="true" className="h-1 bg-linear-to-r from-cian to-cobalto" />
      <Section id="reparacion" label="05 · Servicio extra" title="También reparamos celulares">
        <a
          href="/reparacion"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-accent px-6 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover sm:w-auto"
        >
          Ver reparación de celulares
          <ArrowRight className="size-5 shrink-0" aria-hidden />
        </a>
      </Section>
    </>
  )
}

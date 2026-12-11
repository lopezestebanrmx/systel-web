import { ArrowLeft } from 'lucide-react'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { WhatsAppIcon } from '@/components/BrandIcons'
import { waLink } from '@/lib/whatsapp'
import { HOURS_LABEL, WHATSAPP_DISPLAY } from '@/site'

/** End of /reparacion, with the repair contact that used to be in the shared footer (owner, 2026-12-11). */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-titulo" className="honeycomb relative overflow-hidden bg-page">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 size-[32rem] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.18),rgba(47,107,255,0.08)_45%,transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl justify-items-start gap-5 px-4 py-16 sm:px-6 sm:py-24">
        <h2 id="cta-titulo" className="max-w-3xl text-4xl font-bold sm:text-5xl">
          ¿Se rompió tu celular? Escríbenos y lo reparamos frente a ti.
        </h2>
        <p className="text-lg text-muted">Cuéntanos qué le pasó a tu celular y te cotizamos por WhatsApp.</p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <WhatsAppButton topic="reparacion">Cotiza por WhatsApp</WhatsAppButton>
          <a
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 border border-line bg-surface px-6 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowLeft className="size-5 shrink-0" aria-hidden />
            Volver al inicio
          </a>
        </div>
        <dl className="mt-4 grid w-full gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:max-w-3xl">
          <div className="grid content-start gap-1">
            <dt className="label-mono text-muted">WhatsApp de reparaciones</dt>
            <dd>
              <a href={waLink('reparacion')} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-3 font-mono hover:text-accent">
                <WhatsAppIcon className="size-5 text-accent" />
                {WHATSAPP_DISPLAY}
                <span className="sr-only"> (abre WhatsApp)</span>
              </a>
            </dd>
            <dd className="text-sm text-muted">El asistente contesta las 24 horas.</dd>
          </div>
          <div className="grid content-start gap-1">
            <dt className="label-mono text-muted">Horario de visitas</dt>
            <dd className="flex min-h-11 items-center">{HOURS_LABEL}</dd>
            <dd className="text-sm text-muted">El técnico va a tu casa u oficina y repara frente a ti.</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

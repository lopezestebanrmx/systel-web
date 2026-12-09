import { ArrowLeft } from 'lucide-react'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { HOURS_LABEL } from '@/site'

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
        <p className="text-lg text-muted">
          Visitas de {HOURS_LABEL.toLowerCase()}. El asistente te contesta las 24 horas.
        </p>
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
      </div>
    </section>
  )
}

import { ArrowUpRight, Car, Check, ChevronDown, House, Scissors, Store, Stethoscope } from 'lucide-react'
import { FIXFLOW, FIXFLOW_IDEAS } from '@/content/studio'
import { CHAT_CASE } from '@/content/chatCase'
import { AI_WORKSHOP_URL, FIXFLOW_URL } from '@/site'
import { Section } from '@/components/Section'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { ChatCase } from '@/components/ChatCase'

/** Icons for FIXFLOW_IDEAS.businesses, by key. */
const BUSINESS_ICONS = { consultorio: Stethoscope, inmobiliaria: House, taller: Car, barberia: Scissors, otro: Store }

export function Products() {
  return (
    <Section id="productos" label="02 · Productos" title="FixFlow: software para talleres de reparación" intro={FIXFLOW.intro}>
      <div className="card grid gap-8 border-l-2 border-l-cian p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-12">
        <div className="grid content-start gap-5 lg:sticky lg:top-24 lg:self-start">
          <p className="label-mono text-accent">Proyecto · FixFlow</p>
          <p className="text-lg">{FIXFLOW.text}</p>
          <div className="grid gap-3">
            <h3 className="text-2xl font-semibold">Así atiende el asistente de FixFlow por WhatsApp</h3>
            <ul className="grid gap-3">
              {CHAT_CASE.highlights.map((point) => (
                <li key={point} className="grid grid-cols-[1.25rem_1fr] gap-2.5">
                  <Check className="mt-1 size-4 text-accent" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
            {/* The only link to FixFlow on the whole site. */}
            <a
              href={FIXFLOW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-6 py-3 text-center font-semibold text-on-accent transition-colors hover:bg-accent-hover"
            >
              Conoce FixFlow
              <ArrowUpRight className="size-5 shrink-0" aria-hidden />
              <span className="sr-only">(se abre en otra pestaña)</span>
            </a>
            {/* The sales line, never Systel's repair WhatsApp. */}
            <WhatsAppButton topic="ventas-fixflow" variant="secondary">Cotiza por WhatsApp</WhatsAppButton>
            {/* Shows up once AI_WORKSHOP_URL (src/site.ts) points to the sign-up form. */}
            {AI_WORKSHOP_URL && (
              <a
                href={AI_WORKSHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-line px-6 py-3 text-center font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Taller gratis de IA
                <ArrowUpRight className="size-5 shrink-0" aria-hidden />
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
            )}
          </div>
        </div>
        <ChatCase />
      </div>

      {/*
        "¿Qué negocio tienes?" (owner, 2026-12-11, phase 2): one native <details> per business sharing a
        name, so opening one closes the rest where supported. Medical offices first and open; barbershop last.
      */}
      <div id="otros-negocios" className="mt-14 grid max-w-3xl scroll-mt-18 gap-5">
        <div className="grid gap-2">
          <h3 className="text-3xl font-semibold">{FIXFLOW_IDEAS.title}</h3>
          <p className="text-muted">{FIXFLOW_IDEAS.intro}</p>
        </div>
        <p className="font-display text-2xl font-semibold text-ink-strong">{FIXFLOW_IDEAS.question}</p>
        <div className="grid gap-3">
          {FIXFLOW_IDEAS.businesses.map((business, i) => {
            const Icon = BUSINESS_ICONS[business.key]
            return (
              <details key={business.key} name="negocio" open={i === 0} className="group card open:border-accent/40">
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-5 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/10">
                    <Icon className="size-5 text-accent" aria-hidden />
                  </span>
                  <span className="font-display text-2xl leading-tight font-semibold text-ink-strong">{business.title}</span>
                  <ChevronDown className="ml-auto size-5 shrink-0 text-accent transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <div className="grid gap-4 px-5 pb-5">
                  <ul className="grid gap-2.5">
                    {business.points.map((point) => (
                      <li key={point} className="grid grid-cols-[1.25rem_1fr] gap-2.5">
                        <Check className="mt-1 size-4 text-accent" aria-hidden />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <WhatsAppButton topic={business.line} className="w-full sm:w-auto sm:justify-self-start">
                    Cotiza por WhatsApp
                  </WhatsAppButton>
                </div>
              </details>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

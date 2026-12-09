import { ArrowRight, ArrowUpRight, Car, Check, House, Scissors, Stethoscope } from 'lucide-react'
import { FIXFLOW, FIXFLOW_IDEAS } from '@/content/studio'
import { OTHER_PROJECTS } from '@/content/projects'
import { CHAT_CASE } from '@/content/chatCase'
import { AI_WORKSHOP_URL, FIXFLOW_URL } from '@/site'
import { Section } from '@/components/Section'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { ChatCase } from '@/components/ChatCase'

/** Icons for FIXFLOW_IDEAS.items, in order. */
const IDEA_ICONS = [House, Car, Scissors]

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
            <WhatsAppButton topic="ventas-fixflow" variant="secondary">Quiero información</WhatsAppButton>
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

      <div id="otros-negocios" className="mt-14 grid scroll-mt-18 gap-5">
        <div className="grid max-w-3xl gap-2">
          <h3 className="text-3xl font-semibold">{FIXFLOW_IDEAS.title}</h3>
          <p className="text-muted">{FIXFLOW_IDEAS.intro}</p>
        </div>
        {/* Medical offices first and widest; the rest below, barbershop last. */}
        <article className="card relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-cian to-cobalto" />
          <div className="grid content-start gap-3">
            <span className="grid size-12 place-items-center rounded-full bg-accent/10">
              <Stethoscope className="size-7 text-accent" aria-hidden />
            </span>
            <h4 className="font-display text-3xl leading-tight font-semibold text-ink-strong">{FIXFLOW_IDEAS.featured.title}</h4>
            <p className="text-lg text-muted">{FIXFLOW_IDEAS.featured.text}</p>
          </div>
          <ul className="grid content-center gap-3">
            {FIXFLOW_IDEAS.featured.points.map((point) => (
              <li key={point} className="grid grid-cols-[1.25rem_1fr] gap-2.5 border-b border-line pb-3 last:border-0 last:pb-0">
                <Check className="mt-1 size-4 text-accent" aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
        <ul className="grid gap-4 md:grid-cols-3">
          {FIXFLOW_IDEAS.items.map((item, i) => {
            const Icon = IDEA_ICONS[i]
            return (
              <li key={item.title} className="card grid content-start gap-3 p-6">
                <Icon className="size-7 text-accent" aria-hidden />
                <h4 className="font-display text-2xl leading-tight font-semibold text-ink-strong">{item.title}</h4>
                <p className="text-muted">{item.text}</p>
              </li>
            )
          })}
        </ul>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-muted">{FIXFLOW_IDEAS.more}</p>
          <WhatsAppButton topic="ventas-ia" className="shrink-0">Quiero algo así para mi negocio</WhatsAppButton>
        </div>
      </div>

      <div className="card mt-14 grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div className="grid gap-4">
          <h3 className="text-3xl font-semibold">Otros proyectos</h3>
          <ul className="grid gap-3">
            {OTHER_PROJECTS.map((project) => (
              <li key={project.id} className="grid gap-0.5 border-l-2 border-l-cian pl-4">
                <span className="font-semibold text-ink-strong">{project.name}</span>
                <span className="text-muted">{project.short}</span>
              </li>
            ))}
          </ul>
        </div>
        <a
          href="/proyectos"
          className="inline-flex min-h-12 items-center justify-center gap-2 border border-line bg-surface px-6 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          Ver otros proyectos
          <ArrowRight className="size-5 shrink-0" aria-hidden />
        </a>
      </div>
    </Section>
  )
}

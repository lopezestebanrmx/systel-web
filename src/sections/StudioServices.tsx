import { Bot, Check, ChevronDown, Clapperboard, Code2, PenTool } from 'lucide-react'
import { STUDIO_SERVICES } from '@/content/studio'
import { Section } from '@/components/Section'
import { WhatsAppButton } from '@/components/WhatsAppButton'

const ICONS = [Code2, PenTool, Bot, Clapperboard]

function Items({ items, ordered }: { items: string[]; ordered?: boolean }) {
  const List = ordered ? 'ol' : 'ul'
  return (
    <List className="grid gap-2.5">
      {items.map((item, i) => (
        <li key={item} className="grid grid-cols-[1.5rem_1fr] gap-1.5">
          {ordered ? (
            <span className="font-mono font-medium text-accent" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
          ) : (
            <Check className="mt-1 size-4 text-accent" aria-hidden />
          )}
          <span>{item}</span>
        </li>
      ))}
    </List>
  )
}

/**
 * 01 Qué hacemos (owner, 2026-12-11): same format as "¿Qué negocio tienes?". One native <details> per service
 * sharing a name (opening one closes the rest where supported), all closed: icon + title only. Inside: the
 * plain line, what it includes, examples or how to order, and its own WhatsApp button. No JS.
 * The rows keep the old anchors (#ia, #videos, plus the older #software).
 */
export function StudioServices() {
  return (
    <Section
      id="servicios"
      tone="alt"
      label="01 · Qué hacemos"
      title="Desarrollo, diseño, chatbots y contenido"
      intro="Toca un servicio para ver qué incluye."
    >
      <div className="grid max-w-3xl gap-3">
        {STUDIO_SERVICES.map((service, i) => {
          const Icon = ICONS[i]
          return (
            <details key={service.title} id={service.id} name="servicio" className="group card relative scroll-mt-18 open:border-accent/40 target:border-accent target:ring-2 target:ring-accent/25">
              {/* Old anchor of the former "Software e IA" section, so shared /#software links still land here. */}
              {service.id === 'ia' && <span id="software" className="absolute -top-18" aria-hidden="true" />}
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-5 py-3 [&::-webkit-details-marker]:hidden">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/10">
                  <Icon className="size-5 text-accent" aria-hidden />
                </span>
                <h3 className="font-display text-2xl leading-tight font-semibold text-ink-strong">{service.title}</h3>
                <ChevronDown className="ml-auto size-5 shrink-0 text-accent transition-transform group-open:rotate-180 group-target:rotate-180" aria-hidden />
              </summary>
              <div className="grid gap-4 px-5 pb-5">
                <p className="text-muted">{service.text}</p>
                <Items items={service.points} />
                {service.more && (
                  <div className="grid gap-2.5 border-t border-line pt-3 text-sm text-muted">
                    <p className="label-mono text-accent">{service.more.summary}</p>
                    <Items items={service.more.items} ordered={service.more.ordered} />
                  </div>
                )}
                <WhatsAppButton topic={service.line} className="w-full sm:w-auto sm:justify-self-start">
                  Cotiza por WhatsApp
                </WhatsAppButton>
              </div>
            </details>
          )
        })}
      </div>
    </Section>
  )
}

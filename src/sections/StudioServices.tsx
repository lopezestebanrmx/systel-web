import { Bot, Check, ChevronDown, Clapperboard, Code2, PenTool } from 'lucide-react'
import { STUDIO_SERVICES, type StudioService } from '@/content/studio'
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
 * Everything beyond the title and one line, closed by default (owner, 2026-12-11: fewer words at first
 * sight): what the service includes and, on two cards, examples or how to order. Native <details>, no JS.
 */
function Includes({ service }: { service: StudioService }) {
  return (
    <details className="group border-t border-line pt-3">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 font-semibold text-accent [&::-webkit-details-marker]:hidden">
        Ver qué incluye
        <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="mt-2 grid gap-4">
        <Items items={service.points} />
        {service.more && (
          <div className="grid gap-2.5 border-t border-line pt-3 text-sm text-muted">
            <p className="label-mono text-accent">{service.more.summary}</p>
            <Items items={service.more.items} ordered={service.more.ordered} />
          </div>
        )}
      </div>
    </details>
  )
}

/**
 * 01 Qué hacemos: four cards, each with its own WhatsApp topic. Since 2026-12-11 they also hold what the
 * old sections 03 (IA) and 04 (Videos) said, and their anchors (#ia, #videos, plus the older #software).
 */
export function StudioServices() {
  return (
    <Section
      id="servicios"
      tone="alt"
      label="01 · Qué hacemos"
      title="Desarrollo, diseño, chatbots y contenido"
      intro="Construimos tu sistema, le damos imagen a tu marca y automatizamos el trabajo repetitivo de tu negocio."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STUDIO_SERVICES.map((service, i) => {
          const Icon = ICONS[i]
          return (
            <li key={service.title} id={service.id} className="card relative flex scroll-mt-18 flex-col gap-4 p-6">
              {/* Old anchor of the former "Software e IA" section, so shared /#software links still land here. */}
              {service.id === 'ia' && <span id="software" className="absolute -top-18" aria-hidden="true" />}
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-cian to-cobalto" />
              <span className="grid size-11 place-items-center rounded-full bg-accent/10">
                <Icon className="size-6 text-accent" aria-hidden />
              </span>
              <h3 className="text-3xl font-semibold">{service.title}</h3>
              <p className="text-muted">{service.text}</p>
              {/* Pinned to the card's bottom so the expanders line up across a row on desktop. */}
              <div className="mt-auto grid gap-4">
                <Includes service={service} />
                <WhatsAppButton topic={service.line} variant="secondary" size="sm" className="w-full">
                  Cotiza por WhatsApp
                </WhatsAppButton>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

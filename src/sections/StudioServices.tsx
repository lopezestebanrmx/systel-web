import { Bot, Check, ChevronDown, Clapperboard, Code2, PenTool } from 'lucide-react'
import { STUDIO_SERVICES, type StudioService } from '@/content/studio'
import { Section } from '@/components/Section'
import { WhatsAppButton } from '@/components/WhatsAppButton'

const ICONS = [Code2, PenTool, Bot, Clapperboard]

/** A card's extra detail (what the old IA / Videos sections said), closed by default. Native <details>, no JS. */
function More({ more }: { more: NonNullable<StudioService['more']> }) {
  const List = more.ordered ? 'ol' : 'ul'
  return (
    <details className="group border-t border-line pt-3">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 font-semibold text-accent [&::-webkit-details-marker]:hidden">
        {more.summary}
        <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <List className="mt-2 grid gap-2.5 text-sm text-muted">
        {more.items.map((item, i) => (
          <li key={item} className="grid grid-cols-[1.5rem_1fr] gap-1.5">
            {more.ordered ? (
              <span className="font-mono font-medium text-accent" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
            ) : (
              <Check className="mt-0.5 size-4 text-accent" aria-hidden />
            )}
            <span>{item}</span>
          </li>
        ))}
      </List>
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
              <ul className="mb-1 grid gap-2.5 pt-1">
                {service.points.map((point) => (
                  <li key={point} className="grid grid-cols-[1.25rem_1fr] gap-2.5">
                    <Check className="mt-1 size-4 text-accent" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {service.more && <More more={service.more} />}
              <WhatsAppButton topic={service.line} variant="secondary" size="sm" className="mt-auto w-full">
                Cotiza por WhatsApp
              </WhatsAppButton>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

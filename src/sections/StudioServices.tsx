import { Bot, Check, Clapperboard, Code2, PenTool } from 'lucide-react'
import { STUDIO_SERVICES } from '@/content/studio'
import { Section } from '@/components/Section'
import { WhatsAppButton } from '@/components/WhatsAppButton'

const ICONS = [Code2, PenTool, Bot, Clapperboard]

export function StudioServices() {
  return (
    <Section
      id="servicios"
      tone="alt"
      label="01 · Qué hacemos"
      title="Desarrollo, diseño, IA y videos"
      intro="Construimos tu sistema, le damos imagen a tu marca y automatizamos el trabajo repetitivo de tu negocio."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STUDIO_SERVICES.map((service, i) => {
          const Icon = ICONS[i]
          return (
            <li key={service.title} className="card relative flex flex-col gap-4 p-6">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-cian to-cobalto" />
              <span className="grid size-11 place-items-center rounded-full bg-accent/10">
                <Icon className="size-6 text-accent" aria-hidden />
              </span>
              <h3 className="text-3xl font-semibold">{service.title}</h3>
              <p className="text-muted">{service.text}</p>
              <ul className="mt-auto grid gap-2.5 pt-1">
                {service.points.map((point) => (
                  <li key={point} className="grid grid-cols-[1.25rem_1fr] gap-2.5">
                    <Check className="mt-1 size-4 text-accent" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
      <div className="mt-10">
        <WhatsAppButton topic="ventas">Cuéntanos tu proyecto</WhatsAppButton>
      </div>
    </Section>
  )
}

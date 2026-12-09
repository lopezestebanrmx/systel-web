import { BellRing, Bot, Boxes, Sparkles } from 'lucide-react'
import { AI_FOR_BUSINESS } from '@/content/studio'
import { Section } from '@/components/Section'
import { WhatsAppButton } from '@/components/WhatsAppButton'

const ICONS = [Bot, Boxes, BellRing, Sparkles]

export function AiForBusiness() {
  return (
    <>
      {/* Old anchor of the former "Software e IA" section, so shared /#software links still land here. */}
      <div id="software" aria-hidden="true" className="scroll-mt-18" />
      <Section id="ia" tone="alt" label="03 · IA para tu negocio" title="IA y automatización para tu negocio" intro={AI_FOR_BUSINESS.intro}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {AI_FOR_BUSINESS.examples.map((example, i) => {
            const Icon = ICONS[i]
            return (
              <li key={example.title} className="card grid content-start gap-3 p-6">
                <Icon className="size-7 text-accent" aria-hidden />
                <h3 className="text-2xl font-semibold">{example.title}</h3>
                <p className="text-muted">{example.text}</p>
              </li>
            )
          })}
        </ul>
        <div className="mt-10">
          <WhatsAppButton topic="ventas-ia">Quiero IA para mi negocio</WhatsAppButton>
        </div>
      </Section>
    </>
  )
}

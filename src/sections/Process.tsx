import { PROCESS } from '@/content/studio'
import { Section } from '@/components/Section'

export function Process() {
  return (
    <Section
      id="proceso"
      tone="alt"
      label="05 · Cómo trabajamos"
      title="Así trabajamos un proyecto"
      intro="De la primera plática a la entrega, sabes en qué va tu proyecto."
    >
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {PROCESS.map((step, i) => (
          <li key={step.title} className="relative grid content-start gap-3 pt-6">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-line">
              <div className="h-full w-12 bg-linear-to-r from-cian to-cobalto" />
            </div>
            <span className="font-mono text-sm font-medium text-accent" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="text-2xl font-semibold">
              <span className="sr-only">Paso {i + 1}: </span>
              {step.title}
            </h3>
            <p className="text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

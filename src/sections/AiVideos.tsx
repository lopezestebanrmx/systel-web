import { Film, MonitorPlay, Smartphone } from 'lucide-react'
import { AI_VIDEOS } from '@/content/studio'
import { Section } from '@/components/Section'
import { WhatsAppButton } from '@/components/WhatsAppButton'

const ICONS = [Film, Smartphone, MonitorPlay]

/** The service only: no examples are published yet, so no gallery and no third-party players (CSP). */
export function AiVideos() {
  return (
    <Section id="videos" label="04 · Videos con IA" title="Videos con IA para tu marca" intro={AI_VIDEOS.intro}>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <ul className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {AI_VIDEOS.kinds.map((kind, i) => {
            const Icon = ICONS[i]
            return (
              <li key={kind.title} className="card grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-1 p-5">
                <span className="row-span-2 grid size-11 place-items-center rounded-full bg-accent/10">
                  <Icon className="size-6 text-accent" aria-hidden />
                </span>
                <h3 className="text-2xl font-semibold">{kind.title}</h3>
                <p className="text-muted">{kind.text}</p>
              </li>
            )
          })}
        </ul>
        <div className="card relative grid content-start gap-5 overflow-hidden p-6 sm:p-8">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-cian to-cobalto" />
          <h3 className="text-2xl font-semibold">Cómo pedir tu video</h3>
          <ol className="grid gap-4">
            {AI_VIDEOS.howTo.map((step, i) => (
              <li key={step} className="grid grid-cols-[2rem_1fr] gap-2">
                <span className="font-mono text-sm font-medium text-accent" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <WhatsAppButton topic="ventas-videos" className="mt-2">Cotiza por WhatsApp</WhatsAppButton>
        </div>
      </div>
    </Section>
  )
}

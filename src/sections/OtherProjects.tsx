import { ArrowRight } from 'lucide-react'
import { OTHER_PROJECTS } from '@/content/projects'
import { Section } from '@/components/Section'

/** Home section 06 (owner, 2026-12-11): after the project CTA, before the repair block. Links only to /proyectos. */
export function OtherProjects() {
  return (
    <Section id="otros-proyectos" tone="alt" label="04 · Otros proyectos" title="Otros proyectos">
      <div className="card grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <ul className="grid gap-3">
          {OTHER_PROJECTS.map((project) => (
            <li key={project.id} className="grid gap-0.5 border-l-2 border-l-cian pl-4">
              <span className="font-semibold text-ink-strong">{project.name}</span>
              <span className="text-muted">{project.short}</span>
            </li>
          ))}
        </ul>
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

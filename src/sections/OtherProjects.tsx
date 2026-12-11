import { ArrowRight } from 'lucide-react'
import { OTHER_PROJECTS } from '@/content/projects'
import { Section } from '@/components/Section'
import { ProjectShot } from '@/components/ProjectShot'

/**
 * Home section 04 (owner, 2026-12-11): after the project CTA, before the repair block. Visual cards with
 * each project's real screenshot (phase 2 "portafolio visual") and one line; links only to /proyectos.
 */
export function OtherProjects() {
  return (
    <Section id="otros-proyectos" tone="alt" label="04 · Otros proyectos" title="Otros proyectos">
      <ul className="grid gap-5 sm:grid-cols-2">
        {OTHER_PROJECTS.map((project) => (
          <li key={project.id} className="card grid content-start gap-4 p-4 sm:p-5">
            <ProjectShot image={project.image} sizes="(min-width: 1152px) 540px, (min-width: 640px) 45vw, calc(100vw - 66px)" />
            <div className="grid gap-1 border-l-2 border-l-cian pl-4">
              <p className="label-mono text-accent">{project.kind}</p>
              <h3 className="text-2xl font-semibold">{project.name}</h3>
              <p className="text-muted">{project.short}</p>
            </div>
          </li>
        ))}
      </ul>
      <a
        href="/proyectos"
        className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 border border-line bg-surface px-6 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
      >
        Ver otros proyectos
        <ArrowRight className="size-5 shrink-0" aria-hidden />
      </a>
    </Section>
  )
}

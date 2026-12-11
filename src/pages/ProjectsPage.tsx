import { ArrowRight, ArrowUpRight, AudioLines, Check, Gamepad2, Wrench, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'
import { ProjectShot } from '@/components/ProjectShot'
import { ProjectCta } from '@/sections/ProjectCta'
import { FIXFLOW_PROJECT, OTHER_PROJECTS, PROJECTS_INTRO, type Project } from '@/content/projects'
import { BRAND, ELMAGIC_URL } from '@/site'

function ProjectCard({ project, Icon, children }: { project: Project; Icon: LucideIcon; children?: ReactNode }) {
  return (
    <article id={project.id} aria-labelledby={`${project.id}-titulo`} className="card relative flex scroll-mt-18 flex-col gap-5 p-6 sm:p-8">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-cian to-cobalto" />
      <ProjectShot image={project.image} sizes="(min-width: 1152px) 330px, (min-width: 1024px) 30vw, calc(100vw - 82px)" />
      <div className="flex items-start justify-between gap-3">
        <div className="grid gap-1">
          <p className="label-mono text-accent">{project.kind}</p>
          <h2 id={`${project.id}-titulo`} className="text-4xl font-semibold">
            {project.name}
          </h2>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent/10">
          <Icon className="size-6 text-accent" aria-hidden />
        </span>
      </div>
      <p className="self-start border border-line px-2 py-0.5 font-mono text-xs text-muted">{project.status}</p>
      <p className="text-lg">{project.text}</p>
      <ul className="grid gap-3">
        {project.points.map((point) => (
          <li key={point} className="grid grid-cols-[1.25rem_1fr] gap-2.5">
            <Check className="mt-1 size-4 text-accent" aria-hidden />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      {children && <div className="mt-auto grid justify-items-start gap-3 pt-2">{children}</div>}
    </article>
  )
}

const ICONS: Record<string, LucideIcon> = { 'el-magic': Gamepad2, 'bottom-force': AudioLines }

/** /proyectos: our own products. FixFlow links back to the home case (its only external link lives there). */
export function ProjectsPage() {
  const [elMagic, bottomForce] = OTHER_PROJECTS
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <section aria-labelledby="proyectos-titulo" className="bg-page-alt py-12 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <header className="grid max-w-3xl gap-3">
              <p className="label-mono text-accent">{BRAND} · Proyectos</p>
              <h1 id="proyectos-titulo" className="text-5xl font-bold sm:text-6xl">
                Proyectos
              </h1>
              <p className="text-lg text-muted">{PROJECTS_INTRO}</p>
            </header>
            <div className="mt-10 grid gap-5 sm:mt-12 lg:grid-cols-3">
              <ProjectCard project={FIXFLOW_PROJECT} Icon={Wrench}>
                <a
                  href="/#productos"
                  className="inline-flex min-h-12 items-center justify-center gap-2 border border-line bg-surface px-6 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Ver el caso FixFlow
                  <ArrowRight className="size-5 shrink-0" aria-hidden />
                </a>
              </ProjectCard>
              <ProjectCard project={elMagic} Icon={ICONS[elMagic.id]}>
                <a
                  href={ELMAGIC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-6 py-3 text-center font-semibold text-on-accent transition-colors hover:bg-accent-hover"
                >
                  Jugar El Magic
                  <ArrowUpRight className="size-5 shrink-0" aria-hidden />
                  <span className="sr-only">(se abre en otra pestaña)</span>
                </a>
              </ProjectCard>
              {/* Made for a client: no client name and no link. */}
              <ProjectCard project={bottomForce} Icon={ICONS[bottomForce.id]} />
            </div>
          </div>
        </section>
        <ProjectCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

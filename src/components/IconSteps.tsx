import type { LucideIcon } from 'lucide-react'

export type IconStep = { title: string; text: string; Icon: LucideIcon }

/**
 * A process as icons (owner, 2026-12-11, plan "anti-muros de texto" phase 2): a short title and one
 * short line per step. Two columns on phones, so four steps fit in about half a screen; four from lg.
 */
export function IconSteps({ steps }: { steps: IconStep[] }) {
  return (
    <ol className="grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4 lg:gap-6">
      {steps.map(({ title, text, Icon }, i) => (
        <li key={title} className="grid content-start gap-2.5">
          <div className="flex items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent/10">
              <Icon className="size-6 text-accent" aria-hidden />
            </span>
            <span className="font-mono text-sm font-medium text-accent" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>
          <h3 className="text-xl leading-tight font-semibold sm:text-2xl">
            <span className="sr-only">Paso {i + 1}: </span>
            {title}
          </h3>
          <p className="text-sm text-muted sm:text-base">{text}</p>
        </li>
      ))}
    </ol>
  )
}

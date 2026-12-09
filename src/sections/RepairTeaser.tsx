import { ArrowRight, Check } from 'lucide-react'
import { REPAIR_HERO, REVIEW_FEE } from '@/content/home'
import { REPAIR_TAGLINE } from '@/site'
import { Section } from '@/components/Section'
import { PhotoFigure } from '@/components/PhotoFigure'
import { PHOTOS } from '@/content/photos'

/**
 * Home: the repair line as one card that leads to /reparacion (owner, 2026-12-09). No WhatsApp button
 * here: the repair module, with its own buttons, lives on that page. Keeps the id #reparacion so old
 * /#reparacion links still land on it.
 */
export function RepairTeaser() {
  const points = [...REPAIR_HERO.facts, `Revisión de celular: ${REVIEW_FEE}, traslado incluido`]
  return (
    <>
      <div aria-hidden="true" className="h-1 bg-linear-to-r from-cian to-cobalto" />
      <Section id="reparacion" tone="alt" label="06 · Servicio extra" title="También reparamos tu celular">
        <article className="card relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-cian to-cobalto" />
          <div className="flex flex-col gap-5">
            <h3 className="text-3xl font-semibold">{REPAIR_TAGLINE}</h3>
            <p className="text-muted">El técnico va a tu casa u oficina, repara frente a ti y pagas al final.</p>
            <ul className="grid gap-3">
              {points.map((point) => (
                <li key={point} className="grid grid-cols-[1.25rem_1fr] gap-2.5">
                  <Check className="mt-1 size-4 text-accent" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-2">
              <a
                href="/reparacion"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-accent px-6 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover sm:w-auto"
              >
                Ver reparación de celulares
                <ArrowRight className="size-5 shrink-0" aria-hidden />
              </a>
            </div>
          </div>
          <PhotoFigure
            photo={PHOTOS.rotaNueva}
            sizes="(min-width: 1152px) 480px, (min-width: 1024px) 42vw, calc(100vw - 82px)"
            className="aspect-4/3"
            labelInside
          />
        </article>
      </Section>
    </>
  )
}

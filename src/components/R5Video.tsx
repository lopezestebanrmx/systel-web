import { Check, ChevronDown } from 'lucide-react'
import { R5_VIDEO } from '@/content/studio'
import { WhatsAppButton } from './WhatsAppButton'

/**
 * The R5 story (9:16, dark) framed as a phone-sized player inside a light card, never a dark full-width
 * block. Self-hosted, so the CSP ('self') allows it; no JS: native controls, preload="none" so the
 * 2 MB file only loads on play, captions as a <track> and the full transcript in a <details>.
 */
export function R5Video() {
  return (
    <article className="card relative mt-8 grid gap-8 p-6 sm:p-8 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:items-center lg:gap-12">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-cian to-cobalto" />
      <figure className="mx-auto w-full max-w-[18rem]">
        <div className="rounded-xl border border-line bg-surface p-1.5 shadow-[0_18px_40px_-24px_rgba(38,89,230,0.55)]">
          <video
            className="block aspect-9/16 w-full rounded-lg bg-page-alt"
            controls
            playsInline
            preload="none"
            poster="/video/r5-asistente-poster.webp"
            width={720}
            height={1280}
            aria-describedby="r5-video-transcripcion"
          >
            <source src="/video/r5-asistente.mp4" type="video/mp4" />
            <track kind="captions" src="/video/r5-asistente.vtt" srcLang="es" label="Español" />
            Tu navegador no puede reproducir este video. <a href="/video/r5-asistente.mp4">Descárgalo aquí</a>.
          </video>
        </div>
        <figcaption className="mt-2 text-center font-mono text-[11px] text-muted">{R5_VIDEO.note}</figcaption>
      </figure>

      <div className="grid content-start gap-5">
        <p className="label-mono text-accent">{R5_VIDEO.label}</p>
        <h3 className="text-3xl font-semibold">{R5_VIDEO.title}</h3>
        <p className="text-lg text-muted">{R5_VIDEO.text}</p>
        <ul className="grid gap-3">
          {R5_VIDEO.points.map((point) => (
            <li key={point} className="grid grid-cols-[1.25rem_1fr] gap-2.5">
              <Check className="mt-1 size-4 text-accent" aria-hidden />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <details id="r5-video-transcripcion" className="group border-t border-line pt-4">
          <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-accent [&::-webkit-details-marker]:hidden">
            Leer lo que dice el video
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className="mt-3 grid gap-2 text-muted">
            {R5_VIDEO.transcript.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </details>
        <div>
          {/* The sales line, never Systel's repair WhatsApp. */}
          <WhatsAppButton topic="ventas-ia" variant="secondary" className="w-full sm:w-auto">
            Quiero uno así en mi negocio
          </WhatsAppButton>
        </div>
      </div>
    </article>
  )
}

import { ChevronDown } from 'lucide-react'
import { R5_VIDEO } from '@/content/studio'

/**
 * The R5 story (9:16, dark) as the hero's phone-sized player (owner, 2026-12-11: the video goes first
 * and speaks for itself), framed in light, never a dark full-width block. Self-hosted, so the CSP
 * ('self') allows it; no JS: native controls, preload="none" so the 2 MB file only loads on play
 * (the poster shows meanwhile), captions as a <track> and the full transcript in a <details>.
 */
export function R5Video({ className = '' }: { className?: string }) {
  return (
    <figure className={`mx-auto w-full max-w-[15rem] sm:max-w-[17rem] lg:max-w-[19rem] ${className}`}>
      <div className="rounded-xl border border-line bg-surface p-1.5 shadow-[0_18px_40px_-24px_rgba(38,89,230,0.55)]">
        <video
          className="block aspect-9/16 w-full rounded-lg bg-page-alt"
          controls
          playsInline
          preload="none"
          poster="/video/r5-asistente-poster.webp"
          width={720}
          height={1280}
          aria-label={R5_VIDEO.label}
          aria-describedby="r5-video-transcripcion"
        >
          <source src="/video/r5-asistente.mp4" type="video/mp4" />
          <track kind="captions" src="/video/r5-asistente.vtt" srcLang="es" label="Español" />
          Tu navegador no puede reproducir este video. <a href="/video/r5-asistente.mp4">Descárgalo aquí</a>.
        </video>
      </div>
      <figcaption className="mt-2 grid gap-1 text-center">
        <span className="font-mono text-[11px] text-muted">{R5_VIDEO.note}</span>
        <details id="r5-video-transcripcion" className="group text-left">
          <summary className="mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
            Leer lo que dice el video
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className="mt-1 grid gap-1.5 text-sm text-muted">
            {R5_VIDEO.transcript.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </details>
      </figcaption>
    </figure>
  )
}

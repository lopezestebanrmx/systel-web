import { waHref } from '@/lib/whatsapp'
import { WhatsAppIcon } from './BrandIcons'

/**
 * Always-reachable WhatsApp bar on phones, where most visitors arrive (owner, 2026-12-11, phase 2: a bar
 * with words instead of a round icon, which not everyone reads as a button). The whole bar is one link.
 * The sales line everywhere (owner, 2026-12-09) except on /reparacion, where it goes to Systel's repair
 * number. The footer leaves room for it on phones. public/recepcion.js reads its href and hides it
 * (`data-floating-wa`) once the chat bubble is up.
 */
export function FloatingWhatsApp({ line = 'ventas' }: { line?: 'ventas' | 'reparacion' }) {
  return (
    <a
      href={waHref(line)}
      data-floating-wa=""
      target="_blank"
      rel="noopener"
      className="group fixed inset-x-0 bottom-0 z-30 border-t border-line bg-page/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden"
    >
      <span className="flex min-h-12 items-center justify-center gap-2.5 bg-accent px-6 font-semibold text-on-accent shadow-[0_8px_24px_-10px_rgba(38,89,230,0.55)] transition-colors group-hover:bg-accent-hover">
        <WhatsAppIcon className="size-5 shrink-0" />
        Cotiza por WhatsApp
        <span className="sr-only">{line === 'ventas' ? ' tu proyecto' : ' tu reparación'} (abre WhatsApp)</span>
      </span>
    </a>
  )
}

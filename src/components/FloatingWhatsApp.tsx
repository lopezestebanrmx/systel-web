import { waHref } from '@/lib/whatsapp'
import { WhatsAppIcon } from './BrandIcons'

/**
 * Always-reachable WhatsApp button on phones, where most visitors arrive. The sales line everywhere
 * (owner, 2026-12-09) except on /reparacion, where it goes to Systel's repair number.
 */
export function FloatingWhatsApp({ line = 'ventas' }: { line?: 'ventas' | 'reparacion' }) {
  return (
    <a
      href={waHref(line)}
      // public/recepcion.js hides it on phones once the chat bubble is up (same corner).
      data-floating-wa=""
      target="_blank"
      rel="noopener"
      aria-label={line === 'ventas' ? 'Cuéntanos tu proyecto por WhatsApp (abre WhatsApp)' : 'Cotiza tu reparación por WhatsApp (abre WhatsApp)'}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full bg-accent text-on-accent shadow-[0_8px_24px_-6px_rgba(38,89,230,0.6)] transition-colors hover:bg-accent-hover lg:hidden"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}

import { ArrowDown } from 'lucide-react'
import { waHref, type WaLine } from '@/lib/whatsapp'
import { WhatsAppIcon } from './BrandIcons'

/** `line`: opens WhatsApp with its own prefilled message. `href`: jumps to information on the same page. */
export type QuickPickOption = { label: string; line: WaLine } | { label: string; href: `#${string}` }

/**
 * "¿Qué necesitas?" as big tap targets. On the home they jump to the matching service on the page
 * (owner, 2026-12-14: visitors tapped them looking for information and disliked landing in WhatsApp);
 * on /reparacion they stay wa.me links with a prefilled message. No JavaScript (the production build
 * ships none). An odd last option spans both columns.
 */
export function QuickPick({ title, options }: { title: string; options: QuickPickOption[] }) {
  return (
    <nav aria-label={title} className="grid gap-3">
      <p className="font-display text-2xl font-semibold text-ink-strong">{title}</p>
      <ul className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {options.map((option, i) => (
          <li key={option.label} className={i === options.length - 1 && options.length % 2 === 1 ? 'col-span-2' : undefined}>
            <a
              {...('href' in option ? { href: option.href } : { href: waHref(option.line), target: '_blank', rel: 'noopener' })}
              className="flex min-h-14 items-center gap-2.5 border border-line bg-surface px-3.5 py-2 font-semibold leading-tight text-ink-strong shadow-[0_1px_2px_rgba(5,8,15,0.05)] transition-colors hover:border-accent hover:text-accent sm:px-4"
            >
              {'href' in option ? (
                <ArrowDown className="size-5 shrink-0 text-accent" aria-hidden />
              ) : (
                <WhatsAppIcon className="size-5 shrink-0 text-accent" />
              )}
              <span>{option.label}</span>
              {'line' in option && <span className="sr-only"> (abre WhatsApp)</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

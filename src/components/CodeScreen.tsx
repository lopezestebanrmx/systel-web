/**
 * Decorative editor window for the hero: real lines of src/lib/whatsapp.ts (the sales link every
 * studio button uses), wrapped to fit. Keep them in sync if that function changes.
 */
const LINES: { text: string; tone?: 'key' | 'fn' | 'note' }[][] = [
  [{ text: '// src/lib/whatsapp.ts', tone: 'note' }],
  [{ text: 'export function ', tone: 'key' }, { text: 'salesLink', tone: 'fn' }, { text: '(' }],
  [{ text: "  topic: SalesTopic = 'ventas'," }],
  [{ text: '): string {' }],
  [{ text: '  ' }, { text: 'return ', tone: 'key' }, { text: '`https://wa.me/${SALES_WHATSAPP_NUMBER}' }],
  [{ text: '    ?text=${encodeURIComponent(' }],
  [{ text: '      SALES_MESSAGES[topic])}`' }],
  [{ text: '}' }],
]

const TONE = { key: 'text-accent', fn: 'text-ink-strong font-semibold', note: 'text-muted' } as const

export function CodeScreen() {
  return (
    <div aria-hidden="true" className="card overflow-hidden">
      <div className="flex items-center gap-1.5 border-b border-line bg-page-alt px-4 py-3">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-cian" />
        <span className="ml-3 font-mono text-xs text-muted">whatsapp.ts</span>
      </div>
      <div className="grid grid-cols-[1.5rem_1fr] gap-x-3 overflow-x-hidden px-4 py-5 font-mono text-[12px] leading-[1.7] whitespace-pre text-ink sm:text-[13px]">
        {LINES.map((parts, i) => (
          <p key={i} className="contents">
            <span className="text-right text-muted/60 select-none">{i + 1}</span>
            <span>
              {parts.map((part, j) => (
                <span key={j} className={part.tone ? TONE[part.tone] : undefined}>
                  {part.text}
                </span>
              ))}
            </span>
          </p>
        ))}
      </div>
      <div aria-hidden="true" className="h-1 bg-linear-to-r from-cian to-cobalto" />
    </div>
  )
}

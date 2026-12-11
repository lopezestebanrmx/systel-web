import { STUDIO_HERO, STUDIO_QUICK_PICK } from '@/content/studio'
import { BRAND, TAGLINE } from '@/site'
import { QuickPick } from '@/components/QuickPick'
import { CodeScreen } from '@/components/CodeScreen'

export function Hero() {
  return (
    <section aria-labelledby="hero-titulo" className="relative overflow-hidden bg-page">
      {/* Brand details: a soft cian–cobalto wash and the faint isotipo (md+). Decorative only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 -right-48 size-[44rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.22),rgba(47,107,255,0.10)_45%,transparent_70%)]"
      />
      <img
        src="/brand/systel-isotipo.svg"
        alt=""
        width={120}
        height={120}
        className="pointer-events-none absolute -top-10 right-[4%] hidden size-[26rem] opacity-[0.07] md:block"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
        <div className="grid gap-6">
          <p className="label-mono text-accent">
            {BRAND} · {TAGLINE}
          </p>
          <h1 id="hero-titulo" className="text-5xl font-bold sm:text-6xl">
            {STUDIO_HERO.title}
          </h1>
          <p className="max-w-2xl text-lg text-muted sm:text-xl">{STUDIO_HERO.lead}</p>
          {/* The hero's call to action: one tap opens the sales WhatsApp with what the visitor wants. */}
          <QuickPick title={STUDIO_QUICK_PICK.title} options={[...STUDIO_QUICK_PICK.options]} />
          <a href="#productos" className="inline-flex min-h-11 w-fit items-center font-semibold text-accent hover:text-accent-hover">
            Ver productos ↓
          </a>
        </div>
        {/* Decorative only: it says nothing to a visitor on a phone, so it shows from lg up. */}
        <div className="hidden lg:block">
          <CodeScreen />
        </div>
      </div>
      <div aria-hidden="true" className="h-px bg-linear-to-r from-transparent via-cian/60 to-transparent" />
    </section>
  )
}

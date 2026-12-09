import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'
import { RepairHero } from '@/sections/RepairHero'
import { RepairServices } from '@/sections/RepairServices'
import { HowItWorks } from '@/sections/HowItWorks'
import { Zones } from '@/sections/Zones'
import { Warranty } from '@/sections/Warranty'
import { Faq } from '@/sections/Faq'
import { FinalCta } from '@/sections/FinalCta'

/**
 * /reparacion: the phone repair module on its own page (owner, 2026-12-09), so it never mixes with the studio.
 * Every WhatsApp button here goes to Systel's number (R5, FixFlow's repair bot), never to the sales line.
 */
export function RepairPage() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        Saltar al contenido
      </a>
      <Header variant="repair" />
      <main id="contenido">
        <RepairHero />
        <RepairServices />
        <HowItWorks />
        <Zones />
        <Warranty />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp line="reparacion" />
    </>
  )
}

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'
import { Hero } from '@/sections/Hero'
import { StudioServices } from '@/sections/StudioServices'
import { Products } from '@/sections/Products'
import { AiForBusiness } from '@/sections/AiForBusiness'
import { AiVideos } from '@/sections/AiVideos'
import { Process } from '@/sections/Process'
import { ProjectCta } from '@/sections/ProjectCta'
import { RepairTeaser } from '@/sections/RepairTeaser'
import { OtherProjects } from '@/sections/OtherProjects'

/** The studio (sales line), then a card that leads to the repair page (/reparacion), then other projects. */
export function HomePage() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <StudioServices />
        <Products />
        <AiForBusiness />
        <AiVideos />
        <Process />
        <ProjectCta />
        <RepairTeaser />
        <OtherProjects />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

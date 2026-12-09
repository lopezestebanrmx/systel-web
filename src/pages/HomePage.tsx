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
import { RepairExtra } from '@/sections/RepairExtra'
import { OtherProjects } from '@/sections/OtherProjects'

/** The studio first (sales line); the repair line closes the page as an extra service (Systel's number). */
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
        <RepairExtra />
        <OtherProjects />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

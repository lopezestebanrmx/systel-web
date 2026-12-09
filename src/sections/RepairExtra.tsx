import type { ReactNode } from 'react'
import { Check, Cpu, Smartphone, type LucideIcon } from 'lucide-react'
import { HARDWARE_SERVICE, REPAIR_SERVICE } from '@/content/home'
import { REPAIR_TAGLINE } from '@/site'
import { Section } from '@/components/Section'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { PhotoFigure } from '@/components/PhotoFigure'
import { PHOTOS, type Photo } from '@/content/photos'
import { HowItWorks } from './HowItWorks'
import { Zones } from './Zones'
import { Warranty } from './Warranty'
import { Faq } from './Faq'
import { FinalCta } from './FinalCta'

type Service = { label: string; title: string; text: string; points: string[] }

const PHOTO_SIZES = '(min-width: 1152px) 480px, (min-width: 1024px) 42vw, calc(100vw - 82px)'

/** One service as a wide card: text and button beside its photo from lg up. */
function ServiceFeature({ service, Icon, photo, children }: { service: Service; Icon: LucideIcon; photo: Photo; children: ReactNode }) {
  return (
    <article className="card relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-cian to-cobalto" />
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3">
          <p className="label-mono text-accent">{service.label}</p>
          <span className="grid size-11 place-items-center rounded-full bg-accent/10">
            <Icon className="size-6 text-accent" aria-hidden />
          </span>
        </div>
        <h3 className="text-3xl font-semibold">{service.title}</h3>
        <p className="text-muted">{service.text}</p>
        <ul className="grid gap-3">
          {service.points.map((point) => (
            <li key={point} className="grid grid-cols-[1.25rem_1fr] gap-2.5">
              <Check className="mt-1 size-4 text-accent" aria-hidden />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-2">{children}</div>
      </div>
      <PhotoFigure photo={photo} sizes={PHOTO_SIZES} className="aspect-4/3" labelInside />
    </article>
  )
}

/**
 * "Servicio extra": the repair line, kept as it was before the studio redesign (texts, rules, anchors).
 * Only Systel's WhatsApp (FixFlow's repair bot) here: never a sales button.
 */
export function RepairExtra() {
  return (
    <>
      <div aria-hidden="true" className="h-1 bg-linear-to-r from-cian to-cobalto" />
      <Section
        id="reparacion"
        tone="alt"
        label="06 · Servicio extra"
        title="También reparamos tu celular"
        intro={`${REPAIR_TAGLINE}: el técnico va a tu casa u oficina, repara frente a ti y pagas al final.`}
      >
        <ServiceFeature service={REPAIR_SERVICE} Icon={Smartphone} photo={PHOTOS.rotaNueva}>
          <WhatsAppButton topic="reparacion" className="w-full sm:w-auto">
            Cotiza tu reparación
          </WhatsAppButton>
        </ServiceFeature>
      </Section>
      <HowItWorks />
      <Zones />
      <Warranty />
      <Section id="hardware" tone="alt" label="10 · Hardware" title="Computadoras y piezas">
        <ServiceFeature service={HARDWARE_SERVICE} Icon={Cpu} photo={PHOTOS.microscopio}>
          <WhatsAppButton topic="hardware" variant="secondary" className="w-full sm:w-auto">
            Cotiza por WhatsApp
          </WhatsAppButton>
        </ServiceFeature>
      </Section>
      <Faq />
      <FinalCta />
    </>
  )
}

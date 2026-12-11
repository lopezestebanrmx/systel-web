import { CalendarCheck, HandCoins, MessageCircle, Wrench } from 'lucide-react'
import { STEPS } from '@/content/home'
import { Section } from '@/components/Section'
import { IconSteps } from '@/components/IconSteps'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { PhotoFigure } from '@/components/PhotoFigure'
import { PHOTOS } from '@/content/photos'

const ICONS = [MessageCircle, CalendarCheck, Wrench, HandCoins]

const VISIT_PHOTOS = [
  { photo: PHOTOS.puerta, caption: 'Llegamos a tu casa u oficina', position: 'object-[50%_60%]' },
  { photo: PHOTOS.ventosa, caption: 'Reparamos frente a ti', position: 'object-[50%_65%]' },
  { photo: PHOTOS.entrega, caption: 'Pagas al terminar', position: 'object-[50%_68%]' },
]

export function HowItWorks() {
  return (
    <Section
      id="como-funciona"
      label="02 · Reparación a domicilio"
      title="Cómo funciona"
      intro="Sin tienda física: el técnico va a tu casa u oficina, repara frente a ti y pagas al final."
    >
      <IconSteps steps={STEPS.map((step, i) => ({ ...step, Icon: ICONS[i] }))} />
      <div className="mt-10 grid grid-cols-3 gap-2 sm:mt-12 sm:gap-6">
        {VISIT_PHOTOS.map(({ photo, caption, position }) => (
          <PhotoFigure
            key={photo.name}
            photo={photo}
            caption={caption}
            position={position}
            className="aspect-4/5"
            sizes="(min-width: 1152px) 352px, 30vw"
          />
        ))}
      </div>
      <div className="mt-10">
        <WhatsAppButton topic="reparacion">Cotiza por WhatsApp</WhatsAppButton>
      </div>
    </Section>
  )
}

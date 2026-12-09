import { MESSENGER_URL } from '@/site'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { MessengerIcon } from '@/components/BrandIcons'

/** Closes the studio part: the sales WhatsApp first, Messenger as the second option. */
export function ProjectCta({ id = 'proyecto-cta' }: { id?: string }) {
  return (
    <section aria-labelledby={`${id}-titulo`} className="honeycomb relative overflow-hidden bg-page">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -bottom-40 size-[32rem] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.18),rgba(47,107,255,0.08)_45%,transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl justify-items-start gap-5 px-4 py-16 sm:px-6 sm:py-24">
        <h2 id={`${id}-titulo`} className="max-w-3xl text-4xl font-bold sm:text-5xl">
          ¿Tienes un proyecto en mente?
        </h2>
        <p className="max-w-2xl text-lg text-muted">Cuéntanos qué necesitas y lo platicamos.</p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <WhatsAppButton topic="ventas">Escríbenos por WhatsApp</WhatsAppButton>
          <a
            href={MESSENGER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2.5 border border-accent px-6 font-semibold text-accent transition-colors hover:bg-accent hover:text-on-accent"
          >
            <MessengerIcon className="size-5 shrink-0" />
            <span>Escríbenos por Messenger</span>
            <span className="sr-only"> (abre Messenger)</span>
          </a>
        </div>
      </div>
    </section>
  )
}

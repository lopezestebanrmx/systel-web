import {
  ArrowUpRight,
  Car,
  Check,
  ChevronDown,
  House,
  MessagesSquare,
  Scissors,
  Store,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { FIXFLOW, FIXFLOW_IDEAS } from "@/content/studio";
import { CHAT_CASE } from "@/content/chatCase";
import { FIXFLOW_PROJECT } from "@/content/projects";
import { AI_WORKSHOP_URL, FIXFLOW_URL } from "@/site";
import { Section } from "@/components/Section";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ChatCase } from "@/components/ChatCase";
import { ProjectShot } from "@/components/ProjectShot";

/** Icons for FIXFLOW_IDEAS.businesses, by key. */
const BUSINESS_ICONS = {
  consultorio: Stethoscope,
  inmobiliaria: House,
  taller: Car,
  barberia: Scissors,
  otro: Store,
};

function Points({ points }: { points: readonly string[] }) {
  return (
    <ul className="grid gap-2.5">
      {points.map((point) => (
        <li key={point} className="grid grid-cols-[1.25rem_1fr] gap-2.5">
          <Check className="mt-1 size-4 text-accent" aria-hidden />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

/** One expandable row, same look as "Qué hacemos" and "¿Qué negocio tienes?". Native <details>, no JS. */
function Row({
  Icon,
  title,
  name,
  children,
}: {
  Icon: LucideIcon;
  title: string;
  name?: string;
  children: ReactNode;
}) {
  return (
    <details name={name} className="group card open:border-accent/40">
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-5 py-3 [&::-webkit-details-marker]:hidden">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/10">
          <Icon className="size-5 text-accent" aria-hidden />
        </span>
        <span className="font-display text-2xl leading-tight font-semibold text-ink-strong">
          {title}
        </span>
        <ChevronDown
          className="ml-auto size-5 shrink-0 text-accent transition-transform group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="grid gap-4 px-5 pb-5">{children}</div>
    </details>
  );
}

/**
 * 02 Productos (owner, 2026-12-11: "muy largo"): at first sight only FixFlow's real screenshot, one line
 * and its two buttons. The chat and the other businesses are closed rows, like "Qué hacemos".
 */
export function Products() {
  return (
    <Section
      id="productos"
      label="02 · Productos"
      title="FixFlow: software para talleres de reparación"
    >
      <div className="grid gap-3">
        <div className="card grid gap-5 border-l-2 border-l-cian p-5 sm:p-6 lg:grid-cols-2 lg:items-center lg:gap-8">
          <ProjectShot
            image={FIXFLOW_PROJECT.image}
            sizes="(min-width: 1152px) 520px, (min-width: 1024px) 45vw, calc(100vw - 74px)"
          />
          <div className="grid gap-5">
            <p className="text-lg">{FIXFLOW.text}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {/* The only link to FixFlow on the whole site. */}
              <a
                href={FIXFLOW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-6 py-3 text-center font-semibold text-on-accent transition-colors hover:bg-accent-hover"
              >
                Conoce FixFlow
                <ArrowUpRight className="size-5 shrink-0" aria-hidden />
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
              {/* The sales line, never Systel's repair WhatsApp. */}
              <WhatsAppButton topic="ventas-fixflow" variant="secondary">
                Cotiza por WhatsApp
              </WhatsAppButton>
              {/* Shows up once AI_WORKSHOP_URL (src/site.ts) points to the sign-up form. */}
              {AI_WORKSHOP_URL && (
                <a
                  href={AI_WORKSHOP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 border border-line px-6 py-3 text-center font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Taller gratis de IA
                  <ArrowUpRight className="size-5 shrink-0" aria-hidden />
                  <span className="sr-only">(se abre en otra pestaña)</span>
                </a>
              )}
            </div>
          </div>
        </div>
        <Row Icon={MessagesSquare} title="Ver el chat real">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start lg:gap-10">
            <Points points={CHAT_CASE.highlights} />
            <ChatCase />
          </div>
        </Row>
      </div>

      {/*
        "¿Qué negocio tienes?" (owner, 2026-12-11): one native <details> per business sharing a name, so
        opening one closes the rest where supported. All closed. Medical offices first; barbershop last.
      */}
      <div
        id="otros-negocios"
        className="mt-10 grid max-w-3xl scroll-mt-18 gap-3"
      >
        <div className="grid gap-1">
          <h3 className="text-3xl font-semibold">{FIXFLOW_IDEAS.question}</h3>
          <p className="text-muted">{FIXFLOW_IDEAS.intro}</p>
        </div>
        {FIXFLOW_IDEAS.businesses.map((business) => (
          <Row
            key={business.key}
            Icon={BUSINESS_ICONS[business.key]}
            title={business.title}
            name="negocio"
          >
            <Points points={business.points} />
            <WhatsAppButton
              topic={business.line}
              className="w-full sm:w-auto sm:justify-self-start"
            >
              Cotiza por WhatsApp
            </WhatsAppButton>
          </Row>
        ))}
      </div>
    </Section>
  );
}

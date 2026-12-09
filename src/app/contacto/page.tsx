import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import { negocio } from "@/data/negocio";

export const metadata: Metadata = {
  title: "Contacto | La Moderna",
  description: "Dirección, horarios y contacto de La Moderna.",
};

export default function ContactoPage() {
  return (
    <>
      <section className="bg-grain bg-ink text-paper-high">
        <div className="mx-auto max-w-6xl px-5 py-14 text-center">
          <p className="font-tag text-xs font-semibold uppercase tracking-widest text-mustard">
            Contacto
          </p>
          <h1 className="font-display mt-3 text-4xl text-paper-high sm:text-5xl">
            Te esperamos
          </h1>
        </div>
        <div className="rule-double-light" />
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2">
        <Reveal className="space-y-8">
          <div>
            <p className="font-tag text-xs font-semibold uppercase tracking-widest text-oxblood">
              Dirección
            </p>
            <p className="font-accent mt-2 text-xl text-ink">
              {negocio.direccion}
            </p>
            {negocio.mapsUrl ? (
              <a
                href={negocio.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-tag text-xs font-semibold uppercase tracking-wide text-oxblood underline underline-offset-4"
              >
                Cómo llegar →
              </a>
            ) : null}
          </div>

          <div>
            <p className="font-tag text-xs font-semibold uppercase tracking-widest text-oxblood">
              Horarios
            </p>
            <ul className="mt-2 divide-y divide-ink/10 font-body">
              {negocio.horarios.map((h) => (
                <li key={h.dia} className="flex justify-between py-2">
                  <span className="text-ink-soft">{h.dia}</span>
                  <span className="font-tag text-sm text-ink">
                    {h.horario}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-tag text-xs font-semibold uppercase tracking-widest text-oxblood">
              Hablanos
            </p>
            <p className="mt-2 font-body text-ink-soft">{negocio.telefono}</p>
            {negocio.email ? (
              <a
                href={`mailto:${negocio.email}`}
                className="mt-1 block font-body text-ink-soft underline underline-offset-4"
              >
                {negocio.email}
              </a>
            ) : null}
            <div className="mt-3 flex flex-wrap gap-3">
              {negocio.whatsappUrl ? (
                <a
                  href={negocio.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ticket-shadow-sm rounded-xl border-2 border-ink bg-mustard px-5 py-2.5 font-tag text-xs font-semibold uppercase tracking-widest text-ink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  WhatsApp
                </a>
              ) : null}
              {negocio.instagram ? (
                <a
                  href={negocio.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ticket-shadow-sm rounded-xl border-2 border-ink bg-paper-high px-5 py-2.5 font-tag text-xs font-semibold uppercase tracking-widest text-oxblood transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  Instagram
                </a>
              ) : null}
              {negocio.facebook ? (
                <a
                  href={negocio.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ticket-shadow-sm rounded-xl border-2 border-ink bg-paper-high px-5 py-2.5 font-tag text-xs font-semibold uppercase tracking-widest text-oxblood transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  Facebook
                </a>
              ) : null}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto flex aspect-[4/3] max-w-md -rotate-1 items-center justify-center overflow-hidden rounded-2xl border-[10px] border-paper-high bg-paper-deep ticket-shadow">
            <span className="text-6xl" aria-hidden>
              📍
            </span>
            <span className="font-tag absolute bottom-3 right-3 rounded-lg border border-ink/30 bg-paper-high px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-ink-soft">
              Mapa próximamente
            </span>
          </div>
        </Reveal>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { negocio } from "@/data/negocio";

export const metadata: Metadata = {
  title: "Contacto | La Moderna",
  description: "Dirección, horarios y contacto de La Moderna.",
};

export default function ContactoPage() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 text-center">
          <p className="font-tag text-xs uppercase tracking-widest text-gold">
            Contacto
          </p>
          <h1 className="mt-2 font-display text-4xl text-yellow sm:text-5xl">
            Te esperamos
          </h1>
        </div>
        <div className="bg-tiles-sm h-2 w-full" />
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2">
        <div className="space-y-8">
          <div>
            <p className="font-tag text-xs uppercase tracking-widest text-crust">
              Dirección
            </p>
            <p className="mt-2 font-display text-xl text-ink">
              {negocio.direccion}
            </p>
            {negocio.mapsUrl ? (
              <a
                href={negocio.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-body text-sm font-bold uppercase tracking-wide text-crust underline underline-offset-4"
              >
                Cómo llegar →
              </a>
            ) : null}
          </div>

          <div>
            <p className="font-tag text-xs uppercase tracking-widest text-crust">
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
            <p className="font-tag text-xs uppercase tracking-widest text-crust">
              Hablanos
            </p>
            <p className="mt-2 font-body text-ink-soft">{negocio.telefono}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {negocio.whatsappUrl ? (
                <a
                  href={negocio.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-yellow px-5 py-2.5 font-body text-sm font-bold uppercase tracking-wide text-ink transition-transform hover:scale-105"
                >
                  WhatsApp
                </a>
              ) : null}
              {negocio.instagram ? (
                <a
                  href={negocio.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border-2 border-ink px-5 py-2.5 font-body text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  Instagram
                </a>
              ) : null}
              {negocio.facebook ? (
                <a
                  href={negocio.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border-2 border-ink px-5 py-2.5 font-body text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  Facebook
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div className="relative flex min-h-64 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-light via-yellow to-gold">
          <span className="text-6xl" aria-hidden>
            📍
          </span>
          <span className="font-tag absolute bottom-3 right-3 rounded bg-ink/80 px-2 py-1 text-[10px] uppercase tracking-wide text-paper/80">
            Mapa próximamente
          </span>
        </div>
      </div>
    </>
  );
}

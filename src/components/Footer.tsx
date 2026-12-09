import Link from "next/link";
import { negocio } from "@/data/negocio";

// Fijo en vez de `new Date()`: Next.js (Cache Components) no admite valores
// no deterministas durante el prerender de un Server Component.
const COPYRIGHT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="mt-auto bg-ink text-paper-high">
      <div className="rule-double-light" />

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2">
        <div className="font-tag text-sm">
          <p className="text-xs font-semibold uppercase tracking-widest text-mustard">
            Horarios
          </p>
          <ul className="mt-2 space-y-1 text-paper-high/80">
            {negocio.horarios.map((h) => (
              <li key={h.dia} className="flex justify-between gap-4">
                <span>{h.dia}</span>
                <span className="text-paper-high/60">{h.horario}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="font-body text-sm">
          <p className="font-tag text-xs font-semibold uppercase tracking-widest text-mustard">
            Encontranos
          </p>
          <p className="mt-2 text-paper-high/80">{negocio.direccion}</p>
          <p className="mt-1 text-paper-high/80">{negocio.telefono}</p>
          <Link
            href="/contacto"
            className="mt-3 inline-block font-tag text-xs uppercase tracking-wide text-mustard underline underline-offset-4"
          >
            Ver cómo llegar →
          </Link>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 border-t border-paper-high/15 px-5 py-4 font-tag text-xs text-paper-high/50">
        <span>© {COPYRIGHT_YEAR} La Moderna SRL</span>
        <div className="stamp h-12 w-12 shrink-0 rotate-[-6deg] flex-col text-[6px] font-semibold uppercase leading-tight tracking-wide text-paper-high/60">
          <span>La Moderna</span>
          <span className="text-paper-high/40">✦</span>
          <span>Panadería</span>
          <span>artesanal</span>
        </div>
      </div>
    </footer>
  );
}

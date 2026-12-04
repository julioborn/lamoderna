import Link from "next/link";
import { negocio } from "@/data/negocio";

// Fijo en vez de `new Date()`: Next.js (Cache Components) no admite valores
// no deterministas durante el prerender de un Server Component.
const COPYRIGHT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="mt-auto bg-ink text-paper-high">
      <div className="rule-double-light" />

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-[auto_1fr_1fr] sm:items-start">
        <div className="flex justify-center sm:justify-start">
          <div className="stamp h-28 w-28 shrink-0 rotate-[-6deg] flex-col font-tag text-[10px] font-semibold uppercase leading-tight tracking-wide text-paper-high/90">
            <span>La Moderna</span>
            <span className="my-1 text-paper-high/60">✦</span>
            <span>Panadería</span>
            <span>artesanal</span>
          </div>
        </div>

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

      <div className="border-t border-paper-high/15 px-5 py-4 text-center font-tag text-xs text-paper-high/50">
        © {COPYRIGHT_YEAR} La Moderna SRL
      </div>
    </footer>
  );
}

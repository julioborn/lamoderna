import Link from "next/link";
import { negocio } from "@/data/negocio";

// Fijo en vez de `new Date()`: Next.js (Cache Components) no admite valores
// no deterministas durante el prerender de un Server Component.
const COPYRIGHT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="mt-auto bg-ink text-paper">
      <div className="bg-tiles-sm h-2 w-full" />

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-yellow">La Moderna</p>
          <p className="mt-2 font-body text-sm text-paper/70">
            {negocio.rubro}
          </p>
        </div>

        <div className="font-body text-sm">
          <p className="font-tag text-xs uppercase tracking-widest text-gold">
            Horarios
          </p>
          <ul className="mt-2 space-y-1 text-paper/80">
            {negocio.horarios.map((h) => (
              <li key={h.dia} className="flex justify-between gap-4">
                <span>{h.dia}</span>
                <span className="font-tag text-paper/60">{h.horario}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="font-body text-sm">
          <p className="font-tag text-xs uppercase tracking-widest text-gold">
            Encontranos
          </p>
          <p className="mt-2 text-paper/80">{negocio.direccion}</p>
          <p className="mt-1 text-paper/80">{negocio.telefono}</p>
          <Link
            href="/contacto"
            className="mt-3 inline-block font-semibold text-yellow underline underline-offset-4"
          >
            Ver cómo llegar →
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-4 text-center font-body text-xs text-paper/50">
        © {COPYRIGHT_YEAR} La Moderna SRL
      </div>
    </footer>
  );
}

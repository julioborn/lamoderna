import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categorias } from "@/data/productos";

export const metadata: Metadata = {
  title: "Catálogo | La Moderna",
  description: "Todo lo que horneamos en La Moderna: pan, facturas, tortas y salados.",
};

export default function CatalogoPage() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 text-center">
          <p className="font-tag text-xs uppercase tracking-widest text-gold">
            Catálogo
          </p>
          <h1 className="mt-2 font-display text-4xl text-yellow sm:text-5xl">
            Todo lo que horneamos
          </h1>
          <p className="mx-auto mt-3 max-w-xl font-body text-paper/70">
            Elegí una categoría o recorré todo el mostrador.
          </p>

          <nav className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {categorias.map((cat) => (
              <a
                key={cat.slug}
                href={`#${cat.slug}`}
                className="rounded-full border border-paper/20 px-4 py-2 font-body text-sm font-semibold text-paper/80 transition-colors hover:border-yellow hover:text-yellow"
              >
                {cat.icono} {cat.nombre}
              </a>
            ))}
          </nav>
        </div>
        <div className="bg-tiles-sm h-2 w-full" />
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-5 py-14">
        {categorias.map((cat) => (
          <section key={cat.slug} id={cat.slug} className="scroll-mt-20">
            <h2 className="font-display text-2xl text-ink sm:text-3xl">
              <span aria-hidden>{cat.icono}</span> {cat.nombre}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cat.productos.map((producto) => (
                <ProductCard
                  key={producto.nombre}
                  producto={producto}
                  icono={cat.icono}
                />
              ))}
            </div>
          </section>
        ))}

        <div className="rounded-2xl bg-paper-dim px-6 py-8 text-center">
          <p className="font-body text-ink-soft/80">
            ¿Buscás algo para un pedido especial o un evento?
          </p>
          <Link
            href="/contacto"
            className="mt-3 inline-block rounded-full bg-yellow px-6 py-3 font-body text-sm font-bold uppercase tracking-wide text-ink transition-transform hover:scale-105"
          >
            Consultanos
          </Link>
        </div>
      </div>
    </>
  );
}

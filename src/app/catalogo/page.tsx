import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/motion/Reveal";
import { categorias } from "@/data/productos";

export const metadata: Metadata = {
  title: "Catálogo | La Moderna",
  description: "Todo lo que horneamos en La Moderna: pan, facturas, tortas y salados.",
};

// Solo mostramos productos que ya tienen foto real cargada.
const categoriasConFoto = categorias
  .map((cat) => ({
    ...cat,
    productos: cat.productos.filter((producto) => producto.imagen),
  }))
  .filter((cat) => cat.productos.length > 0);

export default function CatalogoPage() {
  return (
    <>
      <section className="bg-grain bg-ink text-paper-high">
        <div className="mx-auto max-w-6xl px-5 py-14 text-center">
          <p className="font-tag text-xs font-semibold uppercase tracking-widest text-mustard">
            Catálogo
          </p>
          <h1 className="font-display mt-3 text-4xl text-paper-high sm:text-5xl">
            Todo lo que horneamos
          </h1>
          <p className="mx-auto mt-3 max-w-xl font-accent italic text-paper-high/70">
            Elegí una categoría o recorré todo el mostrador.
          </p>

          <nav className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {categoriasConFoto.map((cat) => (
              <a
                key={cat.slug}
                href={`#${cat.slug}`}
                className="rounded-full border border-paper-high/25 px-4 py-2 font-tag text-xs font-semibold uppercase tracking-wide text-paper-high/80 transition-colors hover:border-mustard hover:text-mustard"
              >
                {cat.icono} {cat.nombre}
              </a>
            ))}
          </nav>
        </div>
        <div className="rule-double-light" />
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-5 py-14">
        {categoriasConFoto.map((cat) => (
          <section key={cat.slug} id={cat.slug} className="scroll-mt-20">
            <Reveal>
              <h2 className="font-display text-2xl text-ink sm:text-3xl">
                <span aria-hidden>{cat.icono}</span> {cat.nombre}
              </h2>
            </Reveal>
            <div className="mt-6 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cat.productos.map((producto, i) => (
                <Reveal key={producto.nombre} delay={i * 0.06} className="h-full">
                  <ProductCard producto={producto} icono={cat.icono} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <Reveal className="rounded-2xl border-2 border-dashed border-ink/30 bg-paper-deep px-6 py-8 text-center">
          <p className="font-accent italic text-ink-soft">
            ¿Buscás algo para un pedido especial o un evento?
          </p>
          <Link
            href="/contacto"
            className="ticket-shadow-sm mt-4 inline-block rounded-xl border-2 border-ink bg-mustard px-6 py-3 font-tag text-xs font-semibold uppercase tracking-widest text-ink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            Consultanos
          </Link>
        </Reveal>
      </div>
    </>
  );
}

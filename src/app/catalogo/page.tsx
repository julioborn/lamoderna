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
    <div className="mx-auto max-w-6xl space-y-16 px-5 py-14 sm:py-20">
      {categoriasConFoto.map((cat) => (
        <section key={cat.slug} id={cat.slug} className="scroll-mt-20">
          <Reveal>
            <h2 className="font-display text-2xl text-ink sm:text-3xl">
              <span aria-hidden>{cat.icono}</span> {cat.nombre}
            </h2>
          </Reveal>
          <div className="mt-6 grid auto-rows-fr grid-cols-2 gap-4 sm:gap-6">
            {cat.productos.map((producto, i) => (
              <Reveal key={producto.nombre} delay={i * 0.06} className="h-full">
                <ProductCard producto={producto} icono={cat.icono} />
              </Reveal>
            ))}
          </div>
        </section>
      ))}

      <Reveal className="rounded-2xl border border-dashed border-ink/25 bg-paper-deep px-6 py-8 text-center">
        <p className="font-accent italic text-ink-soft">
          ¿Buscás algo para un pedido especial o un evento?
        </p>
        <Link
          href="/contacto"
          className="ticket-shadow-sm mt-4 inline-block rounded-full bg-mustard px-6 py-3 font-tag text-xs font-semibold uppercase tracking-widest text-ink transition-all duration-200 hover:-translate-y-1"
        >
          Consultanos
        </Link>
      </Reveal>
    </div>
  );
}

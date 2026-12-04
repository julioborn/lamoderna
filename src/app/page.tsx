import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/motion/Reveal";
import { negocio } from "@/data/negocio";
import { categorias } from "@/data/productos";

// Prioriza productos con foto real; completa con el primero de cada
// categoría que todavía no tenga una.
const conFoto = categorias.flatMap((categoria) =>
  categoria.productos
    .filter((producto) => producto.imagen)
    .map((producto) => ({ categoria, producto }))
);
const sinFoto = categorias
  .map((categoria) => ({ categoria, producto: categoria.productos[0] }))
  .filter(({ producto }) => !producto.imagen);
const destacados = [...conFoto, ...sinFoto].slice(0, 4);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-grain relative overflow-hidden bg-paper">
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-20 text-center sm:py-24">
          <Reveal>
            <Image
              src="/logo-lamoderna.png"
              alt="La Moderna SRL"
              width={420}
              height={330}
              priority
              className="w-60 sm:w-72"
            />
          </Reveal>

          <div className="stamp mt-2 h-24 w-24 rotate-[-5deg] flex-col font-tag text-[10px] uppercase leading-tight tracking-wide text-oxblood">
            <span>Desde</span>
            <span className="font-bold">siempre</span>
            <span className="my-0.5 text-oxblood/60">✦</span>
            <span>Artesanal</span>
          </div>

          <p className="font-accent max-w-lg text-2xl italic text-ink sm:text-3xl">
            {negocio.tagline}
          </p>
          <p className="max-w-xl font-body text-ink-soft">
            Pan recién horneado, facturas de siempre y tortas a pedido.
            Panadería de barrio, hecha a mano, todos los días del año.
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/catalogo"
              className="ticket-shadow-sm rounded-xl border-2 border-ink bg-mustard px-6 py-3 font-tag text-xs font-semibold uppercase tracking-widest text-ink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0"
            >
              Ver catálogo
            </Link>
            <Link
              href="/contacto"
              className="ticket-shadow-sm rounded-xl border-2 border-ink bg-paper-high px-6 py-3 font-tag text-xs font-semibold uppercase tracking-widest text-oxblood transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0"
            >
              Cómo llegar
            </Link>
          </div>
        </div>

        <div className="rule-double" />
      </section>

      {/* Historia */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2 sm:items-center sm:py-24">
        <Reveal>
          <p className="font-tag text-xs font-semibold uppercase tracking-widest text-oxblood">
            Nuestra historia
          </p>
          <h2 className="font-display mt-3 text-3xl leading-tight text-ink sm:text-4xl">
            Más de un barrio nos conoce por el olor a pan caliente
          </h2>
          <p className="mt-4 font-body text-ink-soft">{negocio.historia}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto flex aspect-[4/3] max-w-md rotate-1 items-center justify-center overflow-hidden rounded-2xl border-[10px] border-paper-high bg-paper-deep ticket-shadow">
            <span className="text-6xl" aria-hidden>
              🌾
            </span>
            <span className="font-tag absolute bottom-3 right-3 rounded-lg border border-ink/30 bg-paper-high px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-ink-soft">
              Foto de la panadería próximamente
            </span>
          </div>
        </Reveal>
      </section>

      {/* Nuestros productos */}
      <section className="bg-paper-deep py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="flex items-end justify-between gap-4">
            <div>
              <p className="font-tag text-xs font-semibold uppercase tracking-widest text-oxblood">
                De nuestro mostrador
              </p>
              <h2 className="font-display mt-3 text-3xl text-ink sm:text-4xl">
                Nuestros productos
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="hidden shrink-0 font-tag text-xs font-semibold uppercase tracking-wide text-oxblood underline underline-offset-4 sm:block"
            >
              Ver todo →
            </Link>
          </Reveal>

          <div className="mt-8 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destacados.map(({ categoria, producto }, i) => (
              <Reveal key={producto.nombre} delay={i * 0.08} className="h-full">
                <ProductCard producto={producto} icono={categoria.icono} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Horarios / ubicación */}
      <section className="bg-ink">
        <div className="rule-double-light" />
        <Reveal className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-16 text-center text-paper-high sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-accent text-2xl italic text-mustard">
              ¿Cuándo te esperamos?
            </p>
            <p className="mt-1 font-body text-paper-high/80">
              {negocio.direccion}
            </p>
          </div>
          <Link
            href="/contacto"
            className="ticket-shadow-invert shrink-0 rounded-xl border-2 border-mustard bg-mustard px-6 py-3 font-tag text-xs font-semibold uppercase tracking-widest text-ink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            Horarios y ubicación
          </Link>
        </Reveal>
      </section>
    </>
  );
}

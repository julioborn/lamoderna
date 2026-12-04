import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { negocio } from "@/data/negocio";
import { categorias } from "@/data/productos";

const destacados = categorias.map((cat) => ({
  categoria: cat,
  producto: cat.productos[0],
}));

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <Image
          src="/logo-lamoderna.png"
          alt=""
          aria-hidden
          width={1200}
          height={900}
          className="pointer-events-none absolute -right-24 -top-16 w-[36rem] max-w-none opacity-[0.08] sm:opacity-[0.12]"
        />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-20 text-center sm:py-28">
          <div className="relative inline-block">
            <Image
              src="/logo-lamoderna.png"
              alt="La Moderna SRL"
              width={420}
              height={330}
              priority
              className="w-64 sm:w-80"
            />
            <div className="shine-sweep absolute inset-0" />
          </div>

          <p className="font-display text-2xl text-yellow sm:text-3xl">
            {negocio.tagline}
          </p>
          <p className="max-w-xl font-body text-paper/70">
            Pan recién horneado, facturas de siempre y tortas a pedido.
            Panadería de barrio, hecha a mano, todos los días del año.
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/catalogo"
              className="rounded-full bg-yellow px-6 py-3 font-body text-sm font-bold uppercase tracking-wide text-ink transition-transform hover:scale-105"
            >
              Ver catálogo
            </Link>
            <Link
              href="/contacto"
              className="rounded-full border-2 border-yellow px-6 py-3 font-body text-sm font-bold uppercase tracking-wide text-yellow transition-colors hover:bg-yellow hover:text-ink"
            >
              Cómo llegar
            </Link>
          </div>
        </div>

        <div className="bg-tiles h-3 w-full" />
      </section>

      {/* Historia */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2 sm:items-center sm:py-24">
        <div>
          <p className="font-tag text-xs uppercase tracking-widest text-crust">
            Nuestra historia
          </p>
          <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
            Más de un barrio nos conoce por el olor a pan caliente
          </h2>
          <p className="mt-4 font-body text-ink-soft/80">{negocio.historia}</p>
        </div>

        <div className="relative flex aspect-[4/3] items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-light via-yellow to-gold">
          <span className="text-6xl" aria-hidden>
            🌾
          </span>
          <span className="font-tag absolute bottom-3 right-3 rounded bg-ink/80 px-2 py-1 text-[10px] uppercase tracking-wide text-paper/80">
            Foto de la panadería próximamente
          </span>
        </div>
      </section>

      {/* Destacados */}
      <section className="bg-paper-dim py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-tag text-xs uppercase tracking-widest text-crust">
                Lo más pedido
              </p>
              <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
                Destacados de la semana
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="hidden shrink-0 font-body text-sm font-bold uppercase tracking-wide text-crust underline underline-offset-4 sm:block"
            >
              Ver todo →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destacados.map(({ categoria, producto }) => (
              <ProductCard
                key={categoria.slug}
                producto={producto}
                icono={categoria.icono}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Horarios / ubicación */}
      <section className="bg-ink">
        <div className="bg-tiles-sm h-2 w-full" />
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-16 text-center text-paper sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-display text-2xl text-yellow">
              ¿Cuándo te esperamos?
            </p>
            <p className="mt-1 font-body text-paper/80">
              {negocio.direccion}
            </p>
          </div>
          <Link
            href="/contacto"
            className="shrink-0 rounded-full bg-yellow px-6 py-3 font-body text-sm font-bold uppercase tracking-wide text-ink transition-transform hover:scale-105"
          >
            Horarios y ubicación
          </Link>
        </div>
        <div className="bg-tiles-sm h-2 w-full" />
      </section>
    </>
  );
}

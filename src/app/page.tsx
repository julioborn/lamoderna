import Link from "next/link";
import Image from "next/image";
import ProductCarousel from "@/components/ProductCarousel";
import Reveal from "@/components/motion/Reveal";
import { negocio } from "@/data/negocio";
import { categorias } from "@/data/productos";

// Solo mostramos productos que ya tienen foto real cargada.
const destacados = categorias.flatMap((categoria) =>
  categoria.productos
    .filter((producto) => producto.imagen)
    .map((producto) => ({ categoria, producto, icono: categoria.icono }))
);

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

          <div className="stamp mt-2 h-24 w-24 rotate-[-5deg] flex-col font-tag uppercase leading-tight tracking-wide text-oxblood">
            <span className="text-[9px]">Más de</span>
            <span className="text-xl font-bold leading-none">50</span>
            <span className="text-[9px]">años</span>
            <span className="my-0.5 text-[9px] text-oxblood/60">✦</span>
            <span className="text-[9px]">Artesanal</span>
          </div>

          <p className="font-body text-lg font-semibold text-ink">
            {negocio.rubro}
          </p>
          <p className="font-tag text-sm font-semibold uppercase tracking-wide text-oxblood">
            {negocio.modalidadVenta}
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
            {negocio.antiguedad}
          </h2>
          <p className="mt-4 font-body text-ink-soft">{negocio.historia}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto aspect-[1685/933] max-w-lg rotate-1 overflow-hidden rounded-2xl border-[10px] border-paper-high bg-paper-deep ticket-shadow">
            <Image
              src="/panaderia-interior.png"
              alt="Mostrador de La Moderna"
              fill
              sizes="(min-width: 640px) 32rem, 100vw"
              className="object-cover"
            />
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

          <Reveal delay={0.08} className="mt-8">
            <ProductCarousel items={destacados} />
          </Reveal>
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

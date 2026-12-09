import Link from "next/link";
import Image from "next/image";
import ProductCarousel from "@/components/ProductCarousel";
import Reveal from "@/components/motion/Reveal";
import BlurReveal from "@/components/motion/BlurReveal";
import { negocio } from "@/data/negocio";
import { categorias } from "@/data/productos";

// Solo mostramos productos que ya tienen foto real cargada.
const destacados = categorias.flatMap((categoria) =>
  categoria.productos
    .filter((producto) => producto.imagen)
    .map((producto) => ({ categoria, producto, icono: categoria.icono }))
);

// ratio = ancho/alto real de cada foto, para que el muro tipo mampostería
// reserve el espacio justo sin esperar a que la imagen cargue.
const fotosInterior = [
  { src: "/interior/proceso-amasado.jpg", alt: "Armando los bollos de pan", ratio: 3 / 4 },
  { src: "/interior/pan-sliders-mano.jpg", alt: "Pan para hamburguesas recién hecho", ratio: 3 / 4 },
  { src: "/interior/empaque-pedidos.jpg", alt: "Pedidos listos para repartir", ratio: 4 / 3 },
  { src: "/interior/bollos-fila.jpg", alt: "Bollos de pan en fila, antes de hornear", ratio: 3 / 4 },
  { src: "/interior/carro-bollos-queso.jpg", alt: "Carro con bandejas de pan con queso", ratio: 3 / 4 },
  { src: "/interior/pan-queso-mano.jpg", alt: "Pan con queso recién horneado", ratio: 3 / 4 },
  { src: "/interior/masa-pizza-bollos.jpg", alt: "Masa de pre pizza y bollos listos", ratio: 3 / 4 },
  { src: "/interior/carro-pan-general.jpg", alt: "Carro con bandejas de pan", ratio: 0.92 },
];

export default function Home() {
  return (
    <>
      {/* Hero: foto a pantalla completa */}
      <section className="relative isolate flex w-full min-h-[520px] items-start overflow-hidden sm:aspect-[1685/933] sm:max-h-[820px] sm:min-h-0">
        <Image
          src="/panaderia-interior.png"
          alt="Mostrador de La Moderna"
          fill
          priority
          sizes="100vw"
          className="hero-pan object-cover object-left sm:object-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/35 to-ink/10" />

        <Reveal className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-24 text-center sm:pb-20">
          <p className="font-tag text-xs font-semibold uppercase tracking-widest text-mustard">
            {negocio.rubro}
          </p>
          <h1 className="font-display mx-auto mt-3 max-w-xl text-5xl font-bold leading-[1.05] text-paper-high sm:text-7xl">
            {negocio.nombre}
          </h1>
          <p className="mt-3 font-tag text-[11px] font-semibold uppercase tracking-wide text-paper-high/70">
            {negocio.modalidadVenta}
          </p>
        </Reveal>
      </section>

      {/* Nuestra historia */}
      <section className="bg-grain relative overflow-hidden bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <Reveal className="max-w-2xl">
            <p className="font-tag text-xs font-semibold uppercase tracking-widest text-oxblood">
              Nuestra historia
            </p>
            <h2 className="font-display mt-3 text-3xl leading-tight text-ink sm:text-4xl">
              {negocio.antiguedad}
            </h2>
            <p className="mt-4 font-body text-ink-soft">{negocio.historia}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative h-[70vw] max-h-[520px] min-h-[320px] w-full sm:h-auto sm:max-h-[1050px] sm:min-h-0 sm:aspect-[3/2]">
            <Image
              src="/panaderia-fachada.png"
              alt="Fachada de La Moderna"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="rule-double" />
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

      {/* La panadería por dentro */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="font-tag text-xs font-semibold uppercase tracking-widest text-oxblood">
              Detrás del mostrador
            </p>
            <h2 className="font-display mt-3 text-3xl text-ink sm:text-4xl">
              Así elaboramos cada día
            </h2>
          </Reveal>

          <div className="mt-8 columns-2 gap-4 sm:columns-4 sm:gap-5">
            {fotosInterior.map((foto, i) => (
              <BlurReveal
                key={foto.src}
                delay={(i % 4) * 0.1}
                className="mb-4 break-inside-avoid sm:mb-5"
              >
                <div
                  className="relative w-full overflow-hidden rounded-2xl"
                  style={{ aspectRatio: foto.ratio }}
                >
                  <Image
                    src={foto.src}
                    alt={foto.alt}
                    fill
                    sizes="(min-width: 640px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </BlurReveal>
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
              ¿Dónde nos encontramos?
            </p>
            <p className="mt-1 font-body text-paper-high/80">
              {negocio.direccion}
            </p>
          </div>
          <Link
            href="/contacto"
            className="ticket-shadow-invert shrink-0 rounded-full bg-mustard px-6 py-3 font-tag text-xs font-semibold uppercase tracking-widest text-ink transition-all duration-200 hover:-translate-y-1"
          >
            Horarios y ubicación
          </Link>
        </Reveal>
      </section>
    </>
  );
}

import Image from "next/image";
import type { Producto } from "@/data/productos";

export default function ProductCard({
  producto,
  icono,
}: {
  producto: Producto;
  icono: string;
}) {
  return (
    <article className="ticket-shadow group flex h-full flex-col overflow-hidden rounded-2xl bg-white transition-transform duration-300 ease-out hover:-translate-y-1.5">
      <div className="relative flex aspect-[4/3] shrink-0 items-center justify-center overflow-hidden bg-white">
        {producto.imagen ? (
          <Image
            src={producto.imagen}
            alt={producto.nombre}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className={
              producto.ajuste === "contain"
                ? "object-contain p-6 transition-transform duration-300 ease-out group-hover:scale-105"
                : "object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            }
          />
        ) : (
          <div className="flex flex-col items-center gap-2">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-paper-deep text-3xl">
              {icono}
            </span>
            <span className="font-tag rounded-md bg-paper-deep px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-soft">
              Foto próximamente
            </span>
          </div>
        )}
      </div>

      <div
        className={`flex flex-1 flex-col gap-1 border-t border-ink/10 p-4 ${
          producto.descripcion ? "" : "items-center justify-center text-center"
        }`}
      >
        <h3 className="font-accent line-clamp-2 text-lg font-semibold leading-tight text-ink">
          {producto.nombre}
        </h3>
        {producto.descripcion && (
          <p className="font-body line-clamp-2 text-sm text-ink-soft">
            {producto.descripcion}
          </p>
        )}
        {producto.precio && (
          <p className="font-tag mt-auto pt-2 text-sm font-bold text-oxblood">
            {producto.precio}
          </p>
        )}
      </div>
    </article>
  );
}

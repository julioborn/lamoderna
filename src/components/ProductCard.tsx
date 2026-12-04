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
    <article className="ticket-shadow flex flex-col overflow-hidden rounded-sm border-2 border-ink bg-paper-high transition-transform duration-200 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b-2 border-dashed border-ink/50 bg-mustard">
        {producto.imagen ? (
          <Image
            src={producto.imagen}
            alt={producto.nombre}
            fill
            className="object-cover"
          />
        ) : (
          <>
            <span className="text-5xl drop-shadow-sm" aria-hidden>
              {icono}
            </span>
            <span className="font-tag absolute bottom-2 right-2 rounded-sm border border-ink/30 bg-paper-high/90 px-2 py-0.5 text-[10px] uppercase tracking-wide text-ink-soft">
              Foto próximamente
            </span>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-accent text-lg font-semibold leading-tight text-ink">
          {producto.nombre}
        </h3>
        <p className="font-body text-sm text-ink-soft">
          {producto.descripcion}
        </p>
        {producto.precio && (
          <p className="font-tag mt-auto pt-2 text-sm font-bold text-oxblood">
            {producto.precio}
          </p>
        )}
      </div>
    </article>
  );
}

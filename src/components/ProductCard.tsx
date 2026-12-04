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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-sm transition-shadow hover:shadow-md">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-yellow via-gold to-yellow-light">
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
            <span className="font-tag absolute bottom-2 right-2 rounded bg-ink/80 px-2 py-0.5 text-[10px] uppercase tracking-wide text-paper/80">
              Foto próximamente
            </span>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-display text-lg leading-tight text-ink">
          {producto.nombre}
        </h3>
        <p className="font-body text-sm text-ink-soft/80">
          {producto.descripcion}
        </p>
        {producto.precio && (
          <p className="font-tag mt-auto pt-2 text-sm font-bold text-crust">
            {producto.precio}
          </p>
        )}
      </div>
    </article>
  );
}

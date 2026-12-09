"use client";

import { useRef } from "react";
import ProductCard from "@/components/ProductCard";
import type { Producto } from "@/data/productos";

function ArrowButton({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "left" ? "Ver productos anteriores" : "Ver más productos"}
      className="ticket-shadow-sm flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper-high text-ink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        {direction === "left" ? (
          <polyline points="15 18 9 12 15 6" />
        ) : (
          <polyline points="9 18 15 12 9 6" />
        )}
      </svg>
    </button>
  );
}

export default function ProductCarousel({
  items,
}: {
  items: { producto: Producto; icono: string }[];
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="flex items-center gap-3">
      <ArrowButton direction="left" onClick={() => scrollByCard(-1)} />

      <div
        ref={scrollerRef}
        className="no-scrollbar flex flex-1 snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2"
      >
        {items.map(({ producto, icono }) => (
          <div
            key={producto.nombre}
            className="w-64 shrink-0 snap-start sm:w-72"
          >
            <ProductCard producto={producto} icono={icono} />
          </div>
        ))}
      </div>

      <ArrowButton direction="right" onClick={() => scrollByCard(1)} />
    </div>
  );
}

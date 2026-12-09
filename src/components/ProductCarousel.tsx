"use client";

import { useEffect, useRef } from "react";
import ProductCard from "@/components/ProductCard";
import type { Producto } from "@/data/productos";

const AUTO_SCROLL_SPEED = 28; // px por segundo, lento a propósito
const RESUME_DELAY = 2600; // ms de pausa tras tocar antes de retomar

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
      className="ticket-shadow-sm hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-all duration-200 hover:-translate-y-0.5 sm:flex"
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

  // Auto-scroll lento y continuo, solo en mobile (donde no hay flechas).
  // Se pausa apenas la persona toca el carrusel y retoma a los pocos segundos.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const isMobile = window.matchMedia("(max-width: 639px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId = 0;
    let lastTime = 0;
    let direction: 1 | -1 = 1;
    let paused = false;
    let wasDriving = false;
    let resumeTimeout: ReturnType<typeof setTimeout> | undefined;

    // Acumulador en punto flotante: el incremento por frame es menor a 1px,
    // así que no podemos basarnos en el.scrollLeft (redondea a entero) para
    // calcular el siguiente paso o el avance nunca se acumula.
    let pos = el.scrollLeft;

    // El scroll-snap "tira" la posición al punto más cercano apenas se
    // reactiva, lo que daría un salto feo al pausar en un punto intermedio.
    // Por eso va desactivado durante todo el modo mobile, no solo mientras
    // el auto-scroll empuja.
    const applySnapForViewport = () => {
      el.style.scrollSnapType = isMobile.matches ? "none" : "";
    };
    applySnapForViewport();
    isMobile.addEventListener("change", applySnapForViewport);

    const tick = (time: number) => {
      if (!lastTime) lastTime = time;
      const dt = (time - lastTime) / 1000;
      lastTime = time;

      const shouldDrive = !paused && isMobile.matches && !reducedMotion.matches;

      // Si la persona scrolleó manualmente mientras estaba pausado,
      // retomamos desde ahí en vez de saltar a la vieja posición.
      if (shouldDrive && !wasDriving) pos = el.scrollLeft;
      wasDriving = shouldDrive;

      if (shouldDrive) {
        const max = el.scrollWidth - el.clientWidth;
        if (max > 0) {
          pos += direction * AUTO_SCROLL_SPEED * dt;
          if (pos >= max) {
            pos = max;
            direction = -1;
          } else if (pos <= 0) {
            pos = 0;
            direction = 1;
          }
          el.scrollLeft = pos;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const pause = () => {
      paused = true;
      if (resumeTimeout) clearTimeout(resumeTimeout);
      resumeTimeout = setTimeout(() => {
        paused = false;
      }, RESUME_DELAY);
    };

    el.addEventListener("pointerdown", pause, { passive: true });
    el.addEventListener("touchstart", pause, { passive: true });

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimeout) clearTimeout(resumeTimeout);
      el.removeEventListener("pointerdown", pause);
      el.removeEventListener("touchstart", pause);
      el.style.scrollSnapType = "";
    };
  }, []);

  return (
    <div className="flex items-center gap-3">
      <ArrowButton direction="left" onClick={() => scrollByCard(-1)} />

      <div
        ref={scrollerRef}
        className="no-scrollbar flex flex-1 snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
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

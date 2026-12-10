"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

const AUTO_ADVANCE_MS = 3000;
const RESUME_DELAY_MS = 5000;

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
      aria-label={direction === "left" ? "Foto anterior" : "Foto siguiente"}
      className={`absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-paper-high/90 text-ink shadow-md backdrop-blur-sm transition-transform duration-200 hover:scale-105 ${
        direction === "left" ? "left-3 sm:left-5" : "right-3 sm:right-5"
      }`}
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

export default function InteriorSlideshow({
  items,
}: {
  items: { src: string; alt: string }[];
}) {
  const [index, setIndex] = useState(0);
  const pausedUntil = useRef(0);
  const touchStartX = useRef<number | null>(null);

  const goTo = (next: number, manual: boolean) => {
    setIndex(((next % items.length) + items.length) % items.length);
    if (manual) pausedUntil.current = Date.now() + RESUME_DELAY_MS;
  };

  useEffect(() => {
    const id = setInterval(() => {
      if (Date.now() < pausedUntil.current) return;
      setIndex((i) => (i + 1) % items.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [items.length]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      goTo(index + (delta < 0 ? 1 : -1), true);
    }
    touchStartX.current = null;
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative h-[90vw] max-h-[520px] min-h-[320px] w-full overflow-hidden sm:h-auto sm:max-h-[700px] sm:min-h-0 sm:aspect-[16/9]"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={index}
            initial={{ opacity: 0, filter: "blur(16px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(16px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={items[index].src}
              alt={items[index].alt}
              fill
              sizes="100vw"
              className="object-cover object-[center_80%]"
              priority={index === 0}
            />
          </motion.div>
        </AnimatePresence>

        <ArrowButton direction="left" onClick={() => goTo(index - 1, true)} />
        <ArrowButton direction="right" onClick={() => goTo(index + 1, true)} />
      </div>

      <div className="flex justify-center gap-2 px-5">
        {items.map((item, i) => (
          <button
            key={item.src}
            type="button"
            onClick={() => goTo(i, true)}
            aria-label={`Ir a la foto ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-5 bg-oxblood" : "w-1.5 bg-ink/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

const AUTO_ADVANCE_MS = 1800;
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
      className="ticket-shadow-sm flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-all duration-200 hover:-translate-y-0.5"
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
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full items-center gap-3 sm:gap-5">
        <ArrowButton direction="left" onClick={() => goTo(index - 1, true)} />

        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl ticket-shadow sm:max-w-md"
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
                sizes="(min-width: 640px) 28rem, 90vw"
                className="object-cover"
                priority={index === 0}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <ArrowButton direction="right" onClick={() => goTo(index + 1, true)} />
      </div>

      <div className="flex gap-2">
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

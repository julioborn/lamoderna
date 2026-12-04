"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * El logo cuelga de una barra como un cartel de chapa y se asienta con un
 * leve balanceo al cargar la página, como si acabaran de colgarlo.
 */
export default function HangingSign({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center">
      <div className="h-1.5 w-44 rounded-sm bg-ink" />
      <div className="flex w-44 justify-between px-3">
        <span className="h-9 w-0.5 bg-ink/70" />
        <span className="h-9 w-0.5 bg-ink/70" />
      </div>
      <motion.div
        style={{ transformOrigin: "50% 0%" }}
        initial={{ rotate: -7 }}
        animate={{ rotate: 0 }}
        transition={{ type: "spring", stiffness: 60, damping: 7, delay: 0.25 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

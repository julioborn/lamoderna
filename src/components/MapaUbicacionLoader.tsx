"use client";

import dynamic from "next/dynamic";

const MapaUbicacion = dynamic(() => import("@/components/MapaUbicacion"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-paper-deep font-tag text-xs uppercase tracking-wide text-ink-soft">
      Cargando mapa…
    </div>
  ),
});

export default MapaUbicacion;

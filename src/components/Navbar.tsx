"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/logo-lamoderna.png"
            alt="La Moderna"
            width={56}
            height={44}
            className="h-11 w-auto"
            priority
          />
          <span className="font-display text-xl tracking-wide text-yellow">
            La Moderna
          </span>
        </Link>

        <nav className="hidden items-center gap-8 font-body text-sm font-semibold uppercase tracking-wide sm:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-yellow"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Abrir menú"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 sm:hidden"
        >
          <span className="h-0.5 w-6 bg-yellow" />
          <span className="h-0.5 w-6 bg-yellow" />
          <span className="h-0.5 w-6 bg-yellow" />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 px-5 py-3 font-body text-sm font-semibold uppercase tracking-wide sm:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded px-2 py-2 transition-colors hover:bg-white/5 hover:text-yellow"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}

      <div className="bg-tiles-sm h-2 w-full" />
    </header>
  );
}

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
    <header className="rule-double-light sticky top-0 z-50 border-b-0 bg-paper-high">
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
          <span className="font-accent text-xl font-semibold tracking-wide text-ink">
            La Moderna
          </span>
        </Link>

        <nav className="hidden items-center gap-8 font-tag text-xs font-semibold uppercase tracking-[0.1em] sm:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-b-2 border-transparent pb-1 text-ink-soft transition-colors hover:border-oxblood hover:text-oxblood"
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
          <span className="h-0.5 w-6 bg-ink" />
          <span className="h-0.5 w-6 bg-ink" />
          <span className="h-0.5 w-6 bg-ink" />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t-2 border-ink/15 px-5 py-3 font-tag text-xs font-semibold uppercase tracking-[0.1em] sm:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded px-2 py-2 text-ink-soft transition-colors hover:bg-ink/5 hover:text-oxblood"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}

      <div className="rule-double" />
    </header>
  );
}

import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-paper-high">
      <div className="flex justify-center px-5 py-3">
        <Link href="/">
          <Image
            src="/logo-lamoderna.png"
            alt="La Moderna"
            width={205}
            height={150}
            className="h-16 w-auto sm:h-20"
            priority
          />
        </Link>
      </div>

      <nav className="border-t border-ink/10 bg-white">
        {/* grid de 3 columnas iguales: así el centro real queda siempre
            bajo "Catálogo" (la del medio), sin importar el largo de cada
            palabra, y coincide con el centro del logo de arriba */}
        <div className="mx-auto grid max-w-xs grid-cols-3 items-center px-5 py-2 font-tag text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft sm:max-w-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-b-2 border-transparent pb-0.5 text-center transition-colors hover:border-oxblood hover:text-oxblood"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

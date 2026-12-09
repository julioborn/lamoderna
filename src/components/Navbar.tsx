import Image from "next/image";
import Link from "next/link";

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
        {/* Columnas exteriores iguales (1fr) con cada palabra pegada al
            costado que mira al centro: así el espacio hasta "Catálogo" es
            idéntico de los dos lados, sea cual sea el largo de la palabra,
            y "Catálogo" queda exacto bajo el logo. */}
        <div className="mx-auto grid max-w-sm grid-cols-[1fr_auto_1fr] items-center gap-x-6 px-5 py-2 font-tag text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft">
          <Link
            href="/"
            className="justify-self-end border-b-2 border-transparent pb-0.5 transition-colors hover:border-oxblood hover:text-oxblood"
          >
            Inicio
          </Link>
          <Link
            href="/catalogo"
            className="justify-self-center border-b-2 border-transparent pb-0.5 transition-colors hover:border-oxblood hover:text-oxblood"
          >
            Catálogo
          </Link>
          <Link
            href="/contacto"
            className="justify-self-start border-b-2 border-transparent pb-0.5 transition-colors hover:border-oxblood hover:text-oxblood"
          >
            Contacto
          </Link>
        </div>
      </nav>
    </header>
  );
}

// app/components/SiteHeader.tsx
import Image from "next/image";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur sticky-shadow">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.jpeg"
            alt="SoftwareSolutions"
            width={36}
            height={36}
            className="rounded-xl"
          />
          <span className="text-base font-semibold tracking-tight">
            SoftwareSolutions
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/servicios" className="hover:opacity-80">
            Servicios
          </Link>
          <Link href="/casos" className="hover:opacity-80">
            Casos
          </Link>
          <Link href="/proceso" className="hover:opacity-80">
            Proceso
          </Link>
          <Link href="/contacto" className="hover:opacity-80">
            Contacto
          </Link>
        </nav>

        <Link
          href="/contacto"
          className="inline-flex items-center rounded-2xl border border-border px-3 py-2 text-sm font-medium hover:bg-foreground hover:text-background transition btn-sheen"
        >
          Cotizar
        </Link>
      </div>
    </header>
  );
}

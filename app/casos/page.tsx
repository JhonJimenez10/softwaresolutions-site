// app/casos/page.tsx
import Image from "next/image";

export const metadata = { title: "Casos — SoftwareSolutions" };

const casos = [
  {
    title: "Suite de ventas e inventario",
    impact: "−35% tiempo de emisión, 0 errores",
    bullets: [
      "Compras/Ventas",
      "Kardex y lotes",
      "E-factura SRI",
      "Despliegue en la nube",
    ],
    img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "POS multi-sucursal",
    impact: "+28% velocidad de atención",
    bullets: [
      "Offline-first",
      "Perfiles y permisos",
      "Promos y combos",
      "Reportes en tiempo real",
    ],
    img: "https://images.unsplash.com/photo-1551085254-e96b210db58a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Portal de proveedores",
    impact: "−40% tiempo de conciliación",
    bullets: ["Carga masiva", "Aprobaciones", "Notificaciones", "API REST"],
    img: "https://images.unsplash.com/photo-1524666041070-9d87656c25bb?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function CasosPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <header className="mb-10" data-reveal="up">
        <h1 className="text-4xl font-bold tracking-tight">Casos de estudio</h1>
        <p className="mt-2 text-foreground/70">
          Proyectos recientes y sus resultados medibles.
        </p>
      </header>

      <div className="grid gap-6">
        {casos.map((c, idx) => (
          <section
            key={c.title}
            className="rounded-3xl border border-border overflow-hidden card grid md:grid-cols-2"
            data-reveal="up"
            data-reveal-delay={`${100 * idx}`}
          >
            <div className="p-8">
              <p className="text-xs uppercase tracking-wide text-foreground/60">
                Caso #{idx + 1}
              </p>
              <h2 className="mt-2 text-xl font-bold tracking-tight">
                {c.title}
              </h2>
              <p className="mt-2 text-sm text-foreground/70">{c.impact}</p>
              <ul className="mt-4 text-sm space-y-2">
                {c.bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
              <a
                href="/contacto"
                className="mt-6 inline-flex rounded-2xl border border-border px-4 py-2 text-sm font-medium hover:bg-white/5"
              >
                Solicitar un demo
              </a>
            </div>
            <div className="relative min-h-[260px]">
              <Image src={c.img} alt={c.title} fill className="object-cover" />
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

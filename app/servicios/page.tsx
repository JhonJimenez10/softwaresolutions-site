// app/servicios/page.tsx
import Image from "next/image";

export const metadata = { title: "Servicios — SoftwareSolutions" };

const servicios = [
  {
    title: "Sistemas a medida",
    desc: "Aplicaciones web y APIs modernas, seguras y escalables.",
    img: "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=1200&auto=format&fit=crop",
    items: ["Arquitectura", "Desarrollo", "Pruebas", "CI/CD"],
  },
  {
    title: "E-factura & Inventario",
    desc: "Ventas, compras, kardex, lotes, costos y reportes.",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
    items: ["SRI/Electrónica", "Catálogo y stock", "Precios", "Informes"],
  },
  {
    title: "Soporte & Evolución",
    desc: "Acompañamos el ciclo de vida del software.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
    items: ["Monitoreo", "Mantenimiento", "Mejoras", "Capacitaciones"],
  },
];

export default function ServiciosPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <header className="mb-10" data-reveal="up">
        <h1 className="text-4xl font-bold tracking-tight">Servicios</h1>
        <p className="mt-2 text-foreground/70">
          Soluciones end-to-end o por fases, según tu necesidad.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-6">
        {servicios.map((s, idx) => (
          <article
            key={s.title}
            className="overflow-hidden rounded-2xl border border-border bg-card card"
            data-reveal="up"
            data-reveal-delay={`${120 * idx}`}
          >
            <div className="relative h-44 w-full">
              <Image src={s.img} alt={s.title} fill className="object-cover" />
            </div>
            <div className="p-5">
              <h2 className="font-semibold">{s.title}</h2>
              <p className="mt-1 text-sm text-foreground/70">{s.desc}</p>
              <ul className="mt-3 grid gap-1 text-sm">
                {s.items.map((i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      {/* CTA */}
      <div
        className="mt-12 flex flex-wrap gap-3"
        data-reveal="up"
        data-reveal-delay="180"
      >
        <a
          href="/contacto"
          className="rounded-2xl bg-primary text-background px-5 py-3 font-medium hover:opacity-90 btn-sheen"
        >
          Solicitar propuesta
        </a>
        <a
          href="/proceso"
          className="rounded-2xl border border-border px-5 py-3 font-medium hover:bg-white/5"
        >
          Ver nuestro proceso
        </a>
      </div>
    </main>
  );
}

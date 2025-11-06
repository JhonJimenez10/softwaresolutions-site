// app/proceso/page.tsx
export const metadata = { title: "Proceso — SoftwareSolutions" };

const pasos = [
  {
    t: "Descubrimiento",
    d: "Reunión de kick-off, objetivos, alcance, mapa de actores y riesgos.",
  },
  {
    t: "Prototipo",
    d: "Wireframes navegables, feedback con usuarios y criterios de aceptación.",
  },
  {
    t: "Construcción",
    d: "Sprints quincenales, CI/CD, pruebas automáticas y revisión técnica.",
  },
  {
    t: "Entrega & Soporte",
    d: "Despliegue, capacitación, monitoreo, evolución y mesa de ayuda.",
  },
];

export default function ProcesoPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <header className="mb-10" data-reveal="up">
        <h1 className="text-4xl font-bold tracking-tight">Nuestro proceso</h1>
        <p className="mt-2 text-foreground/70">
          Enfocado en entregas frecuentes, calidad y visibilidad.
        </p>
      </header>

      <section className="grid md:grid-cols-4 gap-4">
        {pasos.map((p, i) => (
          <article
            key={p.t}
            className="rounded-2xl border border-border p-5 card"
            data-reveal="up"
            data-reveal-delay={`${90 * i}`}
          >
            <div className="text-4xl font-black text-primary">{i + 1}</div>
            <h2 className="mt-2 font-semibold">{p.t}</h2>
            <p className="mt-1 text-sm text-foreground/70">{p.d}</p>
          </article>
        ))}
      </section>

      {/* FAQs cortas */}
      <section className="mt-14 grid md:grid-cols-2 gap-6">
        {[
          {
            q: "¿Cómo se estiman costos y plazos?",
            a: "Con un backlog priorizado y milestones quincenales; transparencia total en alcance vs. presupuesto.",
          },
          {
            q: "¿Puedo integrar sistemas existentes?",
            a: "Sí, trabajamos con APIs REST/GraphQL, webhooks y conectores personalizados.",
          },
          {
            q: "¿Qué incluye el soporte?",
            a: "Monitoreo básico, corrección de bugs y pequeños ajustes priorizados por impacto.",
          },
          {
            q: "¿Quién es dueño del código?",
            a: "El cliente. Repositorios privados, licencias y acceso desde el día 1.",
          },
        ].map((f, i) => (
          <div
            key={f.q}
            className="rounded-2xl border border-border p-5 bg-card card"
            data-reveal="up"
            data-reveal-delay={`${80 * i}`}
          >
            <h3 className="font-medium">{f.q}</h3>
            <p className="mt-1 text-sm text-foreground/70">{f.a}</p>
          </div>
        ))}
      </section>

      <div className="mt-12" data-reveal="up">
        <a
          href="/contacto"
          className="rounded-2xl bg-primary text-background px-5 py-3 font-medium hover:opacity-90 btn-sheen"
        >
          Agendar una llamada
        </a>
      </div>
    </main>
  );
}

// app/page.tsx
import Image from "next/image";
import Link from "next/link";

const features = ["E-Factura", "Inventario", "POS", "Integraciones"];
const msg = encodeURIComponent("Hola 👋 quiero cotizar un sistema a medida.");
const wa1 = `https://wa.me/593979117231?text=${msg}`;
const wa2 = `https://wa.me/593983363729?text=${msg}`;

export default function Home() {
  return (
    <div className="min-h-screen text-foreground">
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Spotlights de fondo */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div
            className="absolute -top-24 -left-24 h-[480px] w-[480px] rounded-full blur-3xl opacity-25"
            style={{
              background:
                "radial-gradient(circle at center, rgba(56,189,248,.65), transparent 60%)",
            }}
          />
          <div
            className="absolute -bottom-24 -right-24 h-[520px] w-[520px] rounded-full blur-3xl opacity-25"
            style={{
              background:
                "radial-gradient(circle at center, rgba(99,102,241,.65), transparent 60%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-10 px-4 py-20">
          {/* Columna izquierda */}
          <div>
            <span
              className="inline-flex items-center rounded-full border border-border px-3 py-1 text-xs"
              data-reveal="up"
            >
              Facturación electrónica · Inventario · Software a medida
            </span>

            <h1
              className="mt-5 text-5xl font-extrabold leading-tight tracking-tight"
              data-reveal="up"
              data-reveal-delay="100"
            >
              <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent drop-shadow">
                Construimos software que
                <br />
                resuelve problemas reales
              </span>
            </h1>

            <p
              className="mt-4 text-lg text-foreground/75"
              data-reveal="up"
              data-reveal-delay="180"
            >
              Ventas, compras, control de stock y e-factura. Integrado a tus
              procesos, con entregas quincenales y soporte continuo.
            </p>

            <div
              className="mt-6 flex flex-wrap items-center gap-3"
              data-reveal="up"
              data-reveal-delay="260"
            >
              <Link
                href="/contacto"
                className="rounded-2xl bg-foreground text-background px-5 py-3 font-medium hover:opacity-90 btn-sheen"
              >
                Solicitar propuesta
              </Link>
              <Link
                href="/casos"
                className="rounded-2xl border border-border px-5 py-3 font-medium hover:bg-white/5"
              >
                Ver casos
              </Link>
            </div>

            <div
              className="mt-4 flex items-center gap-6 text-xs text-foreground/60"
              data-reveal="up"
              data-reveal-delay="340"
            >
              <div>Laravel</div>
              <div>React/TypeScript</div>
              <div>Tailwind</div>
              <div>MySQL</div>
              <div>Docker</div>
            </div>
          </div>

          {/* Columna derecha: mock + tarjetas */}
          <div className="relative">
            <div className="absolute inset-0 -z-10 flex items-center justify-center">
              <div className="h-[380px] w-[520px] rounded-[28px] ring-1 ring-indigo-400/20 glow-ring" />
            </div>

            <div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border bg-card card"
              data-reveal="zoom"
            >
              <Image
                src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop"
                alt="Desarrollo de software — editor de código"
                fill
                className="object-cover"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20" />
            </div>

            <div
              className="animate-float-y absolute -left-3 -bottom-3 md:-left-6 md:-bottom-6"
              data-reveal="left"
              data-reveal-delay="120"
            >
              <div className="rounded-2xl border border-border bg-card/90 backdrop-blur px-4 py-3 shadow-lg">
                <p className="text-xs text-foreground/60">Tiempo de emisión</p>
                <p className="text-lg font-semibold">−35%</p>
              </div>
            </div>

            <div
              className="animate-float-y [animation-delay:1200ms] absolute -right-4 -top-4 md:-right-6 md:-top-6"
              data-reveal="right"
              data-reveal-delay="220"
            >
              <div className="rounded-2xl border border-border bg-card/90 backdrop-blur px-4 py-3 shadow-lg">
                <p className="text-xs text-foreground/60">
                  Errores de facturación
                </p>
                <p className="text-lg font-semibold">0</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST / HIGHLIGHTS */}
      <section className="border-y border-border/60" data-reveal="up">
        <div className="mx-auto max-w-7xl px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {features.map((t, i) => (
            <div
              key={t}
              className="rounded-2xl border border-border bg-card px-4 py-6 card"
              data-reveal="up"
              data-reveal-delay={`${80 * i}`}
            >
              <p className="text-sm font-semibold">{t}</p>
              <p className="mt-2 text-xs text-foreground/60">
                Módulos listos para adaptar a tu operación.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section
        id="servicios"
        className="mx-auto max-w-7xl px-4 py-16"
        data-reveal="up"
      >
        <h2 className="text-3xl font-bold tracking-tight">Servicios</h2>
        <p className="mt-2 text-foreground/70">
          Soluciones end-to-end o por fases, según tu necesidad.
        </p>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Sistemas a medida",
              desc: "Aplicaciones web y APIs modernas, seguras y escalables.",
              img: "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=1200&auto=format&fit=crop",
              items: [
                "Arquitectura",
                "Desarrollo",
                "Pruebas",
                "Despliegue CI/CD",
              ],
            },
            {
              title: "E-factura & Inventario",
              desc: "Ventas, compras, kardex, lotes, costos y reportes.",
              img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
              items: [
                "SRI/Electrónica",
                "Catálogo y stock",
                "Precios y promociones",
                "Informes",
              ],
            },
            {
              title: "Soporte & Evolución",
              desc: "Acompañamos el ciclo de vida del software.",
              img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
              items: [
                "Monitoreo",
                "Mantenimiento",
                "Mejoras continuas",
                "Capacitaciones",
              ],
            },
          ].map((card, idx) => (
            <div
              key={card.title}
              className="overflow-hidden rounded-2xl border border-border bg-card card"
              data-reveal="up"
              data-reveal-delay={`${120 * idx}`}
            >
              <div className="relative h-40 w-full">
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold">{card.title}</h3>
                <p className="mt-1 text-sm text-foreground/70">{card.desc}</p>
                <ul className="mt-3 grid gap-1 text-sm">
                  {card.items.map((i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />{" "}
                      {i}
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <Link
                    href="/servicios"
                    className="text-sm underline underline-offset-4 hover:opacity-80"
                  >
                    Ver todos los servicios
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CASE STUDY PREVIEW */}
      <section
        id="casos"
        className="mx-auto max-w-7xl px-4 pb-16"
        data-reveal="up"
      >
        <div className="rounded-3xl border border-border overflow-hidden card">
          <div className="grid md:grid-cols-2">
            <div className="p-8">
              <p className="text-xs uppercase tracking-wide text-foreground/60">
                Caso destacado
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-tight">
                Suite de ventas e inventario
              </h3>
              <p className="mt-2 text-sm text-foreground/70">
                Implementamos compras/ventas, control de stock y e-factura.
                Resultado: reducción del 35% en tiempos operativos y 0 errores
                de emisión.
              </p>
              <ul className="mt-4 text-sm space-y-2">
                <li>• Migración de datos y capacitación</li>
                <li>• Integración con sistemas existentes</li>
                <li>• Despliegue en la nube y monitoreo</li>
              </ul>
              <Link
                href="/contacto"
                className="mt-6 inline-flex rounded-2xl border border-border px-4 py-2 text-sm font-medium hover:bg-white/5"
              >
                Solicitar un demo
              </Link>
            </div>
            <div className="relative min-h-[280px]">
              <Image
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1200&auto=format&fit=crop"
                alt="Caso de estudio"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PROCESO PREVIEW */}
      <section
        id="proceso"
        className="mx-auto max-w-7xl px-4 pb-16"
        data-reveal="up"
      >
        <h2 className="text-3xl font-bold tracking-tight">Nuestro proceso</h2>
        <div className="mt-8 grid md:grid-cols-4 gap-4">
          {[
            "Descubrimiento",
            "Prototipo",
            "Construcción",
            "Entrega & Soporte",
          ].map((step, idx) => (
            <div
              key={step}
              className="rounded-2xl border border-border p-5 card"
              data-reveal="up"
              data-reveal-delay={`${100 * idx}`}
            >
              <div className="text-4xl font-black text-primary">{idx + 1}</div>
              <h4 className="mt-2 font-semibold">{step}</h4>
              <p className="mt-1 text-sm text-foreground/70">
                Sesiones de trabajo, validación con usuarios y entregas
                quincenales.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA + CONTACT PREVIEW */}
      <section
        id="contacto"
        className="border-t border-border bg-muted/60"
        data-reveal="up"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-2 gap-10">
          <div data-reveal="left">
            <h2 className="text-3xl font-bold tracking-tight">
              ¿Listo para comenzar?
            </h2>
            <p className="mt-2 text-foreground/75">
              Cuéntanos tu objetivo y en 24h te enviamos una propuesta con
              alcance, plazos y costo.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-foreground/80">
              <li>✔ Entregas iterativas y medibles</li>
              <li>✔ Código limpio y documentado</li>
              <li>✔ Soporte y mejora continua</li>
            </ul>

            <div
              className="mt-6 flex flex-wrap gap-3"
              data-reveal="up"
              data-reveal-delay="120"
            >
              <a
                href={wa1}
                target="_blank"
                className="rounded-2xl bg-primary text-background px-5 py-3 font-medium hover:opacity-90 btn-sheen"
              >
                WhatsApp 0979117231
              </a>
              <a
                href={wa2}
                target="_blank"
                className="rounded-2xl border border-border px-5 py-3 font-medium hover:bg-white/5"
              >
                WhatsApp 0983363729
              </a>
              <a
                href="mailto:contacto@softwaresolutions.dev?subject=Quiero%20una%20propuesta"
                className="rounded-2xl border border-border px-5 py-3 font-medium hover:bg-white/5"
              >
                Escribir por correo
              </a>
            </div>
          </div>

          <form
            action="/api/contact"
            method="post"
            className="rounded-2xl border border-border bg-card p-6 grid gap-3 card"
            data-reveal="right"
          >
            <div>
              <label className="text-sm">Nombre</label>
              <input
                name="name"
                required
                className="mt-1 w-full rounded-2xl border border-border bg-background px-3 py-2 outline-none focus:ring-2 ring-primary/40"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label className="text-sm">Correo</label>
              <input
                type="email"
                name="email"
                required
                className="mt-1 w-full rounded-2xl border border-border bg-background px-3 py-2 outline-none focus:ring-2 ring-primary/40"
                placeholder="tucorreo@empresa.com"
              />
            </div>
            <div>
              <label className="text-sm">Mensaje</label>
              <textarea
                name="message"
                required
                className="mt-1 w-full rounded-2xl border border-border bg-background px-3 py-2 min-h-[120px] outline-none focus:ring-2 ring-primary/40"
                placeholder="¿Qué necesitas construir?"
              />
            </div>
            <button
              className="mt-2 rounded-2xl bg-primary text-background px-5 py-3 font-medium hover:opacity-90 btn-sheen"
              type="submit"
            >
              Enviar
            </button>
            <p className="text-xs text-foreground/60">
              También atendemos por WhatsApp y videollamada.
            </p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border" data-reveal="up">
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm flex flex-col md:flex-row items-center justify-between gap-3">
          <p>
            © {new Date().getFullYear()} SoftwareSolutions — Ingeniería de
            Software
          </p>
          <div className="flex gap-4 text-xs text-foreground/60">
            <a href="#" className="hover:opacity-80">
              Términos
            </a>
            <a href="#" className="hover:opacity-80">
              Privacidad
            </a>
            <Link href="/contacto" className="hover:opacity-80">
              Contacto
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

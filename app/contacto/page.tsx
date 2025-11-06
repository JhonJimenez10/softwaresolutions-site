// app/contacto/page.tsx
export const metadata = { title: "Contacto — SoftwareSolutions" };

export default function ContactoPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <header className="mb-10" data-reveal="up">
        <h1 className="text-4xl font-bold tracking-tight">Contacto</h1>
        <p className="mt-2 text-foreground/70">
          Cuéntanos tu objetivo y te enviamos una propuesta en 24h.
        </p>
      </header>

      <section className="grid md:grid-cols-2 gap-10">
        <div data-reveal="left">
          <ul className="space-y-3 text-sm">
            <li>📞 0979117231</li>
            <li>📞 0983363729</li>
            <li>✉️ contacto@softwaresolutions.dev</li>
            <li>🕒 Lun–Vie · 09:00–18:00</li>
          </ul>

          <div className="mt-6 flex gap-3">
            <a
              href="https://wa.me/593979117231?text=Hola%20👋%20quiero%20cotizar%20un%20sistema%20a%20medida."
              target="_blank"
              className="rounded-2xl bg-primary text-background px-5 py-3 font-medium hover:opacity-90 btn-sheen"
            >
              WhatsApp 0979117231
            </a>
            <a
              href="https://wa.me/593983363729?text=Hola%20👋%20quiero%20cotizar%20un%20sistema%20a%20medida."
              target="_blank"
              className="rounded-2xl border border-border px-5 py-3 font-medium hover:bg-white/5"
            >
              WhatsApp 0983363729
            </a>
          </div>

          {/* Mini mapa estático opcional */}
          <div
            className="mt-8 rounded-2xl border border-border bg-card p-4 card text-sm"
            data-reveal="up"
          >
            <p className="text-foreground/70">
              Atendemos en Ecuador y remoto para LATAM. Reuniones por
              videollamada.
            </p>
          </div>
        </div>

        {/* Form igual al home */}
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
      </section>
    </main>
  );
}

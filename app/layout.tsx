// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientFX from "./components/ClientFX";
import SiteHeader from "./components/SiteHeader";

/* --------- Enlaces rápidos (WhatsApp / Tel) --------- */
const msg = encodeURIComponent("Hola 👋 quiero cotizar un sistema a medida.");
const wa1 = `https://wa.me/593979117231?text=${msg}`; // 0979117231
const wa2 = `https://wa.me/593983363729?text=${msg}`; // 0983363729
const telCall1 = "tel:0979117231";
const telCall2 = "tel:0983363729";

/* --------- Fuentes --------- */
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SoftwareSolutions — Ingeniería de Software",
  description:
    "Sistemas a medida: ventas, compras, stock y facturación electrónica. Laravel · React/TS · Tailwind · MySQL · Docker.",
  keywords: [
    "software a medida",
    "facturación electrónica",
    "inventario",
    "ecommerce",
    "sistemas web",
    "Ecuador",
  ],
  openGraph: {
    title: "SoftwareSolutions — Ingeniería de Software",
    description:
      "Diseñamos e implementamos sistemas modernos para tu operación.",
    type: "website",
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ClientFX />
        {/* NAVBAR GLOBAL EN TODAS LAS PÁGINAS */}
        <SiteHeader />

        {/* CONTENIDO DE CADA RUTA */}
        {children}

        {/* ================== Burbujas globales ================== */}
        {/* WhatsApp (derecha) */}
        <div className="fixed bottom-6 right-6 z-[9999]">
          <div className="relative group pointer-events-auto">
            <div
              className="
                absolute bottom-full right-0 mb-3
                opacity-0 pointer-events-none
                group-hover:opacity-100 group-hover:pointer-events-auto
                group-focus-within:opacity-100 group-focus-within:pointer-events-auto
                transition-opacity duration-200
              "
            >
              <div className="rounded-2xl border border-border bg-card card p-2 flex flex-col gap-2">
                <a
                  href={wa1}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-border hover:bg-white/5"
                >
                  <WhatsappIcon /> WhatsApp 0979117231
                </a>
                <a
                  href={wa2}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-border hover:bg-white/5"
                >
                  <WhatsappIcon /> WhatsApp 0983363729
                </a>
              </div>
            </div>

            <a
              href={wa1}
              target="_blank"
              aria-label="Abrir WhatsApp"
              className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-black shadow-lg hover:scale-105 transition-transform"
            >
              <WhatsappIcon className="h-7 w-7" />
            </a>
          </div>
        </div>

        {/* Teléfono (izquierda) */}
        <div className="fixed bottom-6 left-6 z-[9999]">
          <div className="relative group pointer-events-auto">
            <div
              className="
                absolute bottom-full left-0 mb-3
                opacity-0 pointer-events-none
                group-hover:opacity-100 group-hover:pointer-events-auto
                group-focus-within:opacity-100 group-focus-within:pointer-events-auto
                transition-opacity duration-200
              "
            >
              <div className="rounded-2xl border border-border bg-card card p-2 flex flex-col gap-2">
                <a
                  href={telCall1}
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-border hover:bg-white/5"
                >
                  <PhoneIcon /> Llamar 0979117231
                </a>
                <a
                  href={telCall2}
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-border hover:bg-white/5"
                >
                  <PhoneIcon /> Llamar 0983363729
                </a>
              </div>
            </div>

            <a
              href={telCall1}
              aria-label="Llamar ahora"
              className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-background shadow-lg hover:scale-105 transition-transform"
            >
              <PhoneIcon className="h-6 w-6" />
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}

/* ================== Iconos (SVG inline) ================== */
function WhatsappIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .2 5.31.2 11.87c0 2.09.55 4.05 1.5 5.75L0 24l6.61-1.72a11.7 11.7 0 0 0 5.45 1.39h.01c6.56 0 11.86-5.31 11.86-11.87 0-3.17-1.24-6.14-3.41-8.32ZM12.07 21.3h-.01a9.42 9.42 0 0 1-4.8-1.3l-.34-.2-3.92 1.02 1.05-3.82-.22-.35a9.4 9.4 0 0 1-1.46-5.05c0-5.2 4.23-9.43 9.43-9.43 2.52 0 4.89.98 6.67 2.76a9.39 9.39 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.43 9.43Zm5.41-7.07c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.5-.89-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.47.13-.62.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.38-.02-.53-.07-.15-.67-1.6-.92-2.19-.24-.57-.48-.5-.67-.5l-.57-.01c-.2 0-.52.07-.8.38-.27.3-1.05 1.03-1.05 2.5 0 1.47 1.08 2.9 1.23 3.1.15.2 2.12 3.24 5.14 4.55.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.07-.12-.27-.2-.57-.36Z" />
    </svg>
  );
}

function PhoneIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.6 10.8a15.3 15.3 0 0 0 6.6 6.6l2.2-2.2a1.3 1.3 0 0 1 1.3-.32c1.4.47 2.9.73 4.3.73.7 0 1.3.6 1.3 1.3V20a2.7 2.7 0 0 1-2.7 2.7C9.8 22.7 1.3 14.2 1.3 3.9A2.7 2.7 0 0 1 4 1.3h1.7c.7 0 1.3.6 1.3 1.3 0 1.5.26 3 .73 4.3.1.46 0 .95-.33 1.3L6.6 10.8Z" />
    </svg>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { FloatingSupport } from "@/components/layout/floating-support";
import { StarfieldBackground } from "@/components/ui/starfield-background";
import { buildOrganizationJsonLd } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: "BillCodex — Herramientas Digitales, Licencias & Suscripciones Premium",
    template: "%s | BillCodex",
  },
  description:
    "Tienda especializada en herramientas de IA, software de diseño, productividad, streaming 4K y VPN con entrega instantánea en bóveda encriptada y garantía total.",
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: APP_URL,
    siteName: "BillCodex",
    title: "BillCodex — Licencias y Suscripciones Digitales Premium",
    description:
      "Entrega automática, bóveda segura y garantía total en herramientas de IA, diseño, productividad y streaming.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BillCodex — Licencias Digitales Premium",
    description:
      "Compra herramientas de IA, software y suscripciones con entrega instantánea.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = buildOrganizationJsonLd(APP_URL);

  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col font-sans antialiased bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-white selection:text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Providers>
          <StarfieldBackground />
          <Navbar />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingSupport />
        </Providers>
      </body>
    </html>
  );
}

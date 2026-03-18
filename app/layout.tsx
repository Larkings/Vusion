import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// ─── Google Fonts (presentation substitutes)
// Monument Extended → Bebas Neue (similar bold display uppercase feel)
// Neue Machina      → Space Grotesk (geometric, technical body copy)
// Swap these out for the real fonts by replacing with next/font/local
// ──────────────────────────────────────────────────────────────────────────

const monument = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-monument",
  display: "swap",
});

const machina = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-machina",
  display: "swap",
});

// ─── Metadata ──────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://vusionaudio.com"),
  title: {
    template: "%s | Vusion Audio",
    default: "Vusion Audio — Born for Passion. Built for Protection.",
  },
  description:
    "Premium in-ear monitors and hearing protection for DJs, musicians, and audio professionals. Engineered for the stage.",
  keywords: [
    "IEM",
    "in-ear monitors",
    "DJ",
    "hearing protection",
    "HELYES",
    "Earasers",
    "Vusion Audio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vusionaudio.com",
    siteName: "Vusion Audio",
    title: "Vusion Audio — Born for Passion. Built for Protection.",
    description:
      "Premium in-ear monitors and hearing protection for DJs, musicians, and audio professionals.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

// ─── Root layout ───────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${monument.variable} ${machina.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

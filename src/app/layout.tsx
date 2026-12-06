import type { Metadata, Viewport } from "next";
import { Archivo, Courier_Prime } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import SiteFooter from "@/components/SiteFooter";
import ThemeScript from "@/components/ThemeScript";
import PwaRegister from "@/components/PwaRegister";

// Receipt world faces: Archivo (grotesk, display + body) and Courier Prime
// (mono, receipt numerals and line items). Neither is a training-data
// default; both fit a printed receipt.
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});
const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nizafa — YouTube SEO & Growth Tool",
  description:
    "Nizafa helps YouTube creators grow: SEO packs, keyword research, channel audits, trending topics, thumbnail studio, and best time to post — from live public data and the YouTube Data API.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon-192.png", apple: "/icon-192.png" },
};

export const viewport: Viewport = {
  themeColor: "#006b36",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${archivo.variable} ${courierPrime.variable}`}>
      <head>
        <ThemeScript />
      </head>
      <body>
        <PwaRegister />
        <Nav />
        <main className="container">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

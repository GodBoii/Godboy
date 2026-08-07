import type { Metadata } from "next";
import {
  Archivo_Black,
  Anton,
  Bungee,
  Cormorant_Garamond,
  DM_Serif_Display,
  Inter,
  Syne,
  Unbounded,
} from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });
const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hero-g",
});
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hero-o",
});
const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hero-d",
});
const unbounded = Unbounded({
  subsets: ["latin"],
  weight: "900",
  variable: "--font-hero-b",
});
const bungee = Bungee({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hero-y",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-hero-flourish",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://godboy.vercel.app"),
  title: {
    default: "Prajwal Ghadge | AI Systems, Agents & Protocols",
    template: "%s | Prajwal Ghadge",
  },
  description:
    "Portfolio of Prajwal Ghadge, building AI-OS, Aetheria, MTP, agent systems, trading dashboards, protocol experiments, and frontend products.",
  keywords: [
    "Prajwal Ghadge",
    "GodBoii",
    "Godboy",
    "AI systems",
    "AI agents",
    "Aetheria AI",
    "AI-OS",
    "MTP",
    "model tool protocol",
    "Next.js portfolio",
    "agentic infrastructure",
  ],
  authors: [{ name: "Prajwal Ghadge", url: "https://github.com/GodBoii" }],
  creator: "Prajwal Ghadge",
  publisher: "GodBoii",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Godboy",
    title: "Prajwal Ghadge | AI Systems, Agents & Protocols",
    description:
      "AI-OS, Aetheria, MTP, agent systems, trading dashboards, protocol experiments, and frontend products by Prajwal Ghadge.",
    images: [
      {
        url: "/media/Godboy.png",
        width: 1200,
        height: 630,
        alt: "Godboy portfolio preview for Prajwal Ghadge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prajwal Ghadge | AI Systems, Agents & Protocols",
    description:
      "Portfolio of Prajwal Ghadge, building AI-OS, Aetheria, MTP, agent systems, trading dashboards, and frontend products.",
    creator: "@Godboiiiiii",
    images: ["/media/Godboy.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const fontVariables = [
    inter.variable,
    syne.variable,
    archivoBlack.variable,
    anton.variable,
    dmSerif.variable,
    unbounded.variable,
    bungee.variable,
    cormorant.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontVariables}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

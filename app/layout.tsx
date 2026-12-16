import type { Metadata } from "next";
import "./globals.css";
import "./sky.css";
import { AppShell } from "@/components/AppShell";
import { resolveSky, storageKey } from "@/lib/sky";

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
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(() => {
          let choice = null;
          try { choice = localStorage.getItem("${storageKey}") } catch {}
          document.documentElement.dataset.sky = (${resolveSky.toString()})(choice, new Date().getHours()).sky;
        })()` }} />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

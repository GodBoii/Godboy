import type { Metadata } from "next";
import Link from "next/link";
import { X } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Prajwal Ghadge for AI agent systems, Python SDKs, model-tool protocols, Next.js websites, realtime dashboards, and automation prototypes.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | Prajwal Ghadge",
    description:
      "Contact Prajwal Ghadge for AI agent systems, Python SDKs, model-tool protocols, dashboards, and product interfaces.",
    url: "/contact",
    images: [
      {
        url: "/media/Godboy.png",
        width: 1200,
        height: 630,
        alt: "Contact Prajwal Ghadge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Prajwal Ghadge",
    description:
      "Contact Prajwal Ghadge for AI agent systems, Python SDKs, model-tool protocols, dashboards, and product interfaces.",
    images: ["/media/Godboy.png"],
  },
};

export default function ContactPage() {
  return (
    <main className="contact-overlay-page">
      <Link href="/" className="contact-close" aria-label="Close contact">
        <X size={22} />
      </Link>
      <section className="contact-hero wrap">
        <p className="eyebrow">start a project</p>
        <h1>Let&apos;s collaborate!</h1>
      </section>
      <div className="wrap"><ContactForm /></div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import {
  aboutFacts,
  aboutPrinciples,
  focusAreas,
  stackGroups,
  timelineNotes,
} from "@/data/site";
import { TextReveal } from "@/components/TextReveal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Prajwal Ghadge (@GodBoii): building Aetheria AI across desktop and mobile, autonomous trading software for Indian equities and crypto markets, and agent tooling like MTPX.",
  alternates: {
    canonical: "/studio",
  },
  openGraph: {
    title: "About | Prajwal Ghadge",
    description:
      "About Prajwal Ghadge (@GodBoii): Aetheria AI, autonomous trading systems for Indian equities and crypto, and agent protocols.",
    url: "/studio",
    images: [
      {
        url: "/media/Godboy.png",
        width: 1200,
        height: 630,
        alt: "Prajwal Ghadge portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Prajwal Ghadge",
    description:
      "About Prajwal Ghadge (@GodBoii): Aetheria AI, autonomous trading systems for Indian equities and crypto, and agent tooling.",
    images: ["/media/Godboy.png"],
  },
};

export default function StudioPage() {
  return (
    <main>
      <section className={`${styles.hero} wrap`}>
        <p className="eyebrow">About me · @GodBoii</p>
        <TextReveal as="h1">{"Prajwal\nGhadge"}</TextReveal>
        <div className={styles.lead}>
          <p>
            I build AI agents that can actually get work done on a computer, a phone, or in live
            markets—alongside the interfaces that let a human inspect every step.
          </p>
          <p>
            Based in Navi Mumbai, India, I publish and ship under GodBoii. Most of my time right
            now goes into two things: Aetheria AI, a personal assistant built to handle tasks across
            desktop and mobile, and autonomous trading software for Indian equities and crypto
            markets.
          </p>
        </div>
      </section>

      <section className={`${styles.facts} wrap`} aria-label="Snapshot">
        {aboutFacts.map((fact) => (
          <div key={fact.label}>
            <span>{fact.label}</span>
            <strong>{fact.value}</strong>
          </div>
        ))}
      </section>

      <section className="wrap">
        <div className={styles.sectionHead}>
          <h2>What I&apos;m building</h2>
          <p>Active systems and supporting infrastructure.</p>
        </div>
        <div className={styles.focusList}>
          {focusAreas.map((area) => (
            <article className={styles.focusItem} key={area.number}>
              <div>
                <div className={styles.focusHeading}>
                  <span className={styles.index}>{area.number}</span>
                  <h3>{area.title}</h3>
                </div>
                <p className={styles.subtitle}>{area.subtitle}</p>
              </div>
              <div className={styles.focusBody}>
                <p>{area.summary}</p>
                <div className={styles.inlineLinks}>
                  {area.links.map((link) =>
                    link.external ? (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                        {link.label} <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link key={link.href} href={link.href}>
                        {link.label} <code aria-hidden="true">{"-->"}</code>
                      </Link>
                    )
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className={styles.sectionHead}>
          <h2>How I work</h2>
        </div>
        <div className={styles.principlesGrid}>
          {aboutPrinciples.map((item) => (
            <article className={styles.principleCard} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className={styles.sectionHead}>
          <h2>Stack</h2>
          <p>Tools used across current builds.</p>
        </div>
        <div className={styles.rows}>
          {stackGroups.map((group) => (
            <div className={styles.row} key={group.group}>
              <span className={styles.rowLabel}>{group.group}</span>
              <p className={styles.rowValue}>{group.items}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className={styles.sectionHead}>
          <h2>2024 — 2026</h2>
        </div>
        <div className={styles.rows}>
          {timelineNotes.map((entry) => (
            <div className={styles.row} key={entry.year}>
              <span className={styles.rowLabel}>{entry.year}</span>
              <p className={styles.rowValue}>{entry.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className={styles.closing}>
          <Link href="/work">
            Browse all {projects.length} projects <code aria-hidden="true">{"-->"}</code>
          </Link>
          <a href="https://github.com/GodBoii" target="_blank" rel="noreferrer">
            GitHub (@GodBoii) <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}

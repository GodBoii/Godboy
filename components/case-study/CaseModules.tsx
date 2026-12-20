import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProjectEvidence } from "@/lib/types";
import styles from "./CaseStudy.module.css";

export function CaseModules({ evidence }: { evidence: ProjectEvidence }) {
  return (
    <>
      {evidence.image ? (
        <figure className={styles.figure}>
          <div className={styles.visual}>
            <Image src={evidence.image} alt={evidence.alt} fill sizes="(max-width: 1300px) 89vw, 1240px" priority />
          </div>
          <figcaption>
            <div className={styles.captionBar}>
              <span>{evidence.kind}</span>
              <a href={evidence.image} target="_blank" rel="noreferrer" aria-label="Open full-size project image in a new tab">
                Full-size image <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <p>{evidence.caption}</p>
          </figcaption>
        </figure>
      ) : (
        <aside className={styles.empty}><strong>Repository note</strong><p>{evidence.caption}</p></aside>
      )}
      <section className={styles.detail} aria-labelledby="case-example">
        <div>
          <p className={styles.label}>Project example</p>
          <h2 id="case-example">{evidence.exampleTitle}</h2>
          <p className={styles.example}>{evidence.example}</p>
        </div>
        <aside className={styles.sources} aria-labelledby="case-sources">
          <h3 id="case-sources">Source notes</h3>
          <ul>{evidence.sources.map(source => (
            <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">
              <span>{source.label}</span><ArrowUpRight size={16} aria-hidden="true" />
            </a></li>
          ))}</ul>
        </aside>
      </section>
    </>
  );
}

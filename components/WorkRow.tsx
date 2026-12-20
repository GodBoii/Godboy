"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ArchiveProject } from "@/lib/types";
import styles from "./ProjectArchive.module.css";

export function WorkRow({ project, onPreview, onLeave }: {
  project: ArchiveProject;
  onPreview?: (project: ArchiveProject, event: React.MouseEvent) => void;
  onLeave?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const row = ref.current;
    if (!row || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(row, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: .65, ease: "power3.out",
        scrollTrigger: { trigger: row, start: "top 97%" },
      });
    }, row);
    return () => ctx.revert();
  }, []);

  return (
    <Link ref={ref} href={`/work/${project.slug}`} className={`work-row ${styles.row}`}
      onMouseEnter={(event) => onPreview?.(project, event)}
      onMouseMove={(event) => onPreview?.(project, event)} onMouseLeave={onLeave}>
      <span className={styles.thumb} aria-hidden="true">
        {project.image ? <Image src={project.image} alt="" fill sizes="(max-width: 520px) 68px, 132px" />
          : <span className={styles.note}>No visual</span>}
      </span>
      <span className="work-cell work-title">
        <span>{project.title}</span>
        <small className={styles.kind}>{project.number} / {project.category}</small>
      </span>
      <span className="work-cell work-client">{project.client}</span>
      <span className="work-cell work-type">{project.type}<small>{project.awards.join(" / ")}</small></span>
      <span className="work-cell work-year">{project.year}</span>
    </Link>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import type { ArchiveProject } from "@/lib/types";
import styles from "./ProjectArchive.module.css";

export function FloatingPreview({ project, point }: {
  project: ArchiveProject | null;
  point: { x: number; y: number };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = Boolean(project?.image);
  useEffect(() => {
    if (!ref.current || matchMedia("(max-width: 950px), (hover: none), (prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.to(ref.current, {
      x: point.x, y: point.y, xPercent: -50, yPercent: -50,
      opacity: visible ? 1 : 0, clipPath: visible ? "inset(0% 0% 0% 0%)" : "inset(48% 0% 48% 0%)",
      duration: .35, ease: "expo.out", overwrite: true,
    });
    return () => { tween.kill(); };
  }, [point, visible]);

  return (
    <div ref={ref} className={`floating-preview ${styles.preview}`} aria-hidden="true" hidden={!visible}>
      {project?.image && <>
        <div className="media-mask"><Image src={project.image} fill alt="" sizes="320px" /></div>
        <span>{project.kind} / {project.title}</span>
      </>}
    </div>
  );
}

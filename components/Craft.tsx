"use client";

import Image from "next/image";
import Link from "next/link";
import type { SelectedWork } from "@/data/selectedWork";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./Craft.module.css";

export function Craft({ projects }: { projects: SelectedWork[] }) {
  const scene = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const hover = useRef<number | undefined>(undefined);
  const [index, setIndex] = useState(0);
  const project = projects[index];

  useEffect(() => {
    const globe = scene.current;
    if (!globe) return;
    const observer = new IntersectionObserver(([entry]) => {
      globe.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    observer.observe(globe);
    const cancel = () => {
      window.clearTimeout(hover.current);
      globe.removeAttribute("data-targeting");
    };
    window.addEventListener("scroll", cancel, { passive: true });
    return () => {
      cancel();
      window.removeEventListener("scroll", cancel);
      observer.disconnect();
    };
  }, []);

  function open(position: number) {
    window.clearTimeout(hover.current);
    scene.current?.removeAttribute("data-targeting");
    setIndex(position);
    dialog.current?.showModal();
  }

  function step(delta: number) {
    setIndex(current => (current + delta + projects.length) % projects.length);
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.scene} ref={scene}>
        <div className={styles.axis}>
          {projects.map((item, position) => (
            <div key={item.slug} className={styles.orbit}>
              <div className={styles.radius}>
                <button className={styles.tile} aria-label={`View ${item.name}`} aria-haspopup="dialog"
                  onPointerMove={event => {
                    if (event.pointerType !== "mouse" || !matchMedia("(hover: hover)").matches) return;
                    if (scene.current?.hasAttribute("data-targeting")) return;
                    scene.current?.setAttribute("data-targeting", "");
                    hover.current = window.setTimeout(() => open(position), 380);
                  }}
                  onPointerLeave={() => {
                    window.clearTimeout(hover.current);
                    scene.current?.removeAttribute("data-targeting");
                  }}
                  onClick={() => open(position)}>
                  <Image src={item.image} alt="" width={400} height={225} sizes="(max-width: 700px) 32vw, 280px" draggable={false} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <dialog className={styles.post} ref={dialog} aria-labelledby="project-title"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}>
        <div>
          <div className={styles.top}>
            <span className="profile-photo" />
            <strong id="project-title" aria-live="polite">{project.name}</strong>
            <button aria-label="Close project" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <Image key={project.slug} src={project.image} width={1440} height={810}
            sizes="(max-width: 700px) 94vw, 1050px" loading="eager" alt={project.alt} />
          <p className={styles.caption} aria-live="polite">
            <strong>prajwalghadge</strong> {project.caption}
          </p>
          <div className={styles.bottom}>
            <div className={styles.actions}><Link href={`/work/${project.slug}`}>Project details</Link>
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                {project.slug === "gods-eye-earth" ? "GitHub" : "Visit site"} <span aria-hidden="true">↗</span>
              </a></div>
            <button aria-label="Previous project" onClick={() => step(-1)}><ArrowLeft /></button>
            <span>{index + 1} / {projects.length}</span>
            <button aria-label="Next project" onClick={() => step(1)}><ArrowRight /></button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

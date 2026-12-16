"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./Craft.module.css";

const projects = [
  { id: "aetheria", name: "Aetheria AI", url: "https://aetheriaai.online", alt: "Aetheria workspace introduction with a spiral of stars" },
  { id: "workspace", name: "Aetheria Workspace", url: "https://aetheriaai.website", alt: "Aetheria chat with planning and reasoning controls" },
  { id: "touchline", name: "Touchline", url: "https://parimatch-football-prediction.vercel.app/", alt: "Football fixtures and match analysis" },
  { id: "mtpx", name: "MTPX", url: "https://mtp-model-tools-protocol.vercel.app/", alt: "Multi Tool Protocol documentation homepage" },
  { id: "polycognition", name: "PolyCognition", url: "https://www.polycognition.online/", alt: "Overview of AI trading agents for Indian markets" },
  { id: "tradecognition", name: "TradeCognition", url: "https://www.tradecognition.online/", alt: "Market dashboard with a BTC candlestick chart" },
  { id: "gods-eye", name: "God’s Eye", url: "https://github.com/GodBoii/Gods-eye", alt: "Earth console with live satellite and flight overlays" },
];

export function Craft() {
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
            <div key={item.id} className={styles.orbit}>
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
                  <Image src={`/media/craft/${item.id}.webp`} alt="" width={1920} height={1080} unoptimized draggable={false} />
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
          <Image key={project.id} src={`/media/craft/${project.id}.webp`} width={1920} height={1080}
            loading="eager" unoptimized alt={project.alt} />
          <div className={styles.bottom}>
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              {project.id === "gods-eye" ? "View on GitHub" : "Visit site"} <ArrowUpRight size={17} />
            </a>
            <button aria-label="Previous project" onClick={() => step(-1)}><ArrowLeft /></button>
            <span>{index + 1} / {projects.length}</span>
            <button aria-label="Next project" onClick={() => step(1)}><ArrowRight /></button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

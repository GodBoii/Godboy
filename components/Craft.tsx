"use client";

import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { useRef } from "react";
import type { Project } from "@/lib/types";
import { Media } from "./Media";

export function Postcard({ project, title }: { project: Project; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function open() {
    const panel = dialog.current;
    const card = trigger.current;
    if (!panel || !card) return;
    panel.showModal();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = left + width / 2 - innerWidth / 2;
    const y = top + height / 2 - innerHeight / 2;
    panel.animate([{ transform: `translate(${x}px,${y}px) scale(.52)`, opacity: .45 },
      { transform: "none", opacity: 1 }], { duration: 410, easing: "cubic-bezier(.2,.8,.2,1)" });
  }

  return (
    <article className="stamp">
      <button className="postcard" ref={trigger} onClick={open} aria-haspopup="dialog">
        <Media src={project.media} alt="" />
        <span className="caption"><span><small>{project.category}</small>{title}</span><ArrowUpRight /></span>
      </button>
      <dialog ref={dialog} className="detail" aria-label={title}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <form method="dialog"><button aria-label="Close project"><X /></button></form>
          <Media src={project.media} alt={title} />
          <div>
            <small>{project.category} · {project.year}</small>
            <h3>{title}</h3>
            <p>{project.excerpt}</p>
            <Link href={`/work/${project.slug}`} onClick={() => dialog.current?.close()}>View project <ArrowUpRight /></Link>
            {project.repoUrl && <a href={project.repoUrl}>GitHub <ArrowUpRight /></a>}
          </div>
        </div>
      </dialog>
    </article>
  );
}

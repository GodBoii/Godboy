"use client";

import { useState } from "react";
import { FloatingPreview } from "./FloatingPreview";
import { WorkRow } from "./WorkRow";
import type { ArchiveProject } from "@/lib/types";
import styles from "./ProjectArchive.module.css";

export function ProjectArchive({ entries }: { entries: ArchiveProject[] }) {
  const [preview, setPreview] = useState<ArchiveProject | null>(null);
  const [point, setPoint] = useState({ x: 0, y: 0 });

  return (
    <main className="work-page wrap">
      <header className={styles.top}>
        <p className="eyebrow">Work / {entries.length} projects</p>
        <h1>Project archive</h1>
        <p className={styles.lede}>Open a project to see what it does, an example, and the source behind it.</p>
      </header>
      <div className={`work-table-head ${styles.head}`} aria-hidden="true">
        <span>Preview</span><span>Project</span><span>Context</span><span>Work type</span><span>Year</span>
      </div>
      <section aria-label="Projects">
        {entries.map((project) => (
          <WorkRow key={project.slug} project={project}
            onPreview={(item, event) => {
              setPreview(item);
              setPoint({ x: event.clientX, y: event.clientY });
            }}
            onLeave={() => setPreview(null)}
          />
        ))}
      </section>
      <FloatingPreview project={preview} point={point} />
    </main>
  );
}

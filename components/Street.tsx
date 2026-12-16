"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef } from "react";
import styles from "./Street.module.css";

function Pedestrians({ near }: { near: boolean }) {
  const cast = near ? [7, 8, 4, 11, 2, 3, 6, 1, 9] : [0, 5, 9, 2, 6, 11, 8, 4, 3, 10, 1, 7];
  const duration = near ? 21 : 31;
  return (
    <div className={near ? styles.near : styles.far} aria-hidden="true">
      {cast.map((id, index) => {
        const progress = (index + .25 + (id % 3) * .08) / cast.length;
        const pace = ((id % 5) - 2) * .012;
        const stride: CSSProperties & { "--start": string } = {
          animationDuration: duration + "s",
          animationDelay: -duration * progress + "s",
          animationTimingFunction: `cubic-bezier(.33, ${.33 + pace}, .67, ${.67 - pace})`,
          "--start": progress * 100 + "%",
        };
        return (
          <div key={id} className={styles.walker} style={stride}>
            <span style={{
              backgroundPosition: (id % 4) * 100 / 3 + "% " + Math.floor(id / 4) * 50 + "%",
              animationDuration: 460 + (id * 37 + (near ? 53 : 0)) % 137 + "ms",
              animationDelay: -id * 137 + "ms",
              scale: 1 - ((id * 7) % 13) / 100,
            }} />
          </div>
        );
      })}
    </div>
  );
}

export function Street() {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!scene.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      entry.target.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.scene} ref={scene}>
      <strong aria-hidden="true">PRAJWAL</strong>
      <Pedestrians near={false} />
      <Image className={styles.throne} src="/media/prajwal-chair.webp" alt="Prajwal seated on a throne" width={1024} height={1536} unoptimized />
      <Pedestrians near />
    </div>
  );
}

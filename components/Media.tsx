"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cx } from "@/lib/utils";

export function Media({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        player.pause();
        return;
      }
      if (!player.src) player.src = src + "#t=0.1";
      if (!motion.matches) void player.play().catch(() => { player.preload = "metadata"; });
    });
    observer.observe(player);
    return () => observer.disconnect();
  }, [src]);

  return (
    <span className={cx("media-mask", className)}>
      {src.endsWith(".mp4") ? (
        <video key={src} ref={video} aria-label={alt} muted loop playsInline />
      ) : (
        <Image src={src} alt={alt} fill sizes="(max-width: 760px) 95vw, 60vw" />
      )}
    </span>
  );
}

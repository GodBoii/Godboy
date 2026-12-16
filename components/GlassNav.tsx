"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { SkyControl } from "./SkyControl";
import styles from "./GlassNav.module.css";

// Encode the inward normal of the pill in red and green. A neutral 128
// leaves the flat center undisturbed as content passes behind the lens.
function lensMap(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const pixels = ctx.createImageData(width, height);
  const r = height / 2;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x - Math.max(r, Math.min(x, width - r));
      const dy = y - r;
      const distance = Math.hypot(dx, dy);
      const shoulder = Math.max(0, 1 - Math.max(0, r - distance) / 12);
      const strength = 123 * shoulder ** 2 / Math.max(1, distance);
      const i = (y * width + x) * 4;
      pixels.data[i] = 128 - dx * strength;
      pixels.data[i + 1] = 128 - dy * strength;
      pixels.data[i + 3] = 255;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  return canvas.toDataURL();
}

export function GlassNav() {
  const nav = useRef<HTMLElement>(null);
  const map = useRef<SVGFEImageElement>(null);
  const buttonMap = useRef<SVGFEImageElement>(null);
  useEffect(() => {
    const bar = nav.current;
    if (!bar || !window.ResizeObserver || !CSS.supports("backdrop-filter", "url(#rim)")) return;
    const buttonLens = lensMap(88, 44);
    if (buttonLens) buttonMap.current?.setAttribute("href", buttonLens);
    const observer = new ResizeObserver(() => {
      const src = lensMap(bar.clientWidth, bar.clientHeight);
      if (!src || !map.current) return;
      map.current.setAttribute("href", src);
      bar.dataset.lens = "ready";
    });
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

  return (
    <header id="top">
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter id="button-rim" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage ref={buttonMap} result="curve" width="100%" height="100%" preserveAspectRatio="none" />
          <feDisplacementMap in="SourceGraphic" in2="curve" scale="16" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="rim" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage ref={map} result="map" width="100%" height="100%" preserveAspectRatio="none" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="28" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <nav className={styles.bar} ref={nav} aria-label="Main" onPointerMove={event => {
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--light", (event.clientX - rect.left) + "px");
        const control = event.target instanceof Element && event.target.closest("a, button");
        if (control instanceof HTMLElement) {
          control.style.setProperty("--glint", (event.clientX - control.getBoundingClientRect().left) + "px");
        }
      }}>
        <Link href="/#top" aria-label="Prajwal Ghadge home"><span className="profile-photo" /></Link>
        <Link href="/#about">About</Link>
        <Link href="/#work">Craft</Link>
        <a href="#contact">DM</a>
        <SkyControl />
      </nav>
    </header>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Flight() {
  const figure = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (min-width: 761px)", () => {
      gsap.timeline({
        scrollTrigger: { trigger: ".flight-path", start: "top top", end: "bottom bottom", scrub: true },
        defaults: { ease: "sine.inOut" },
      })
        .to(figure.current, { rotation: 16, x: "13vw", scale: 0.75 })
        .to(figure.current, { rotation: -10, x: "24vw", scale: 0.67, y: "-7svh" });
    });
    media.add("(prefers-reduced-motion: no-preference) and (max-width: 760px)", () => {
      gsap.to(figure.current, {
        y: "18svh", rotation: 12, scale: 0.65, ease: "none",
        scrollTrigger: { trigger: ".opening", start: "top top", end: "bottom top", scrub: true },
      });
    });
    return () => media.revert();
  }, []);

  return (
    <div className="flight-track">
      <div className="flyer" ref={figure}>
        <Image src="/media/prajwal-flight.webp" alt="Prajwal in a black trench coat and black sneakers, floating with his arms open" width={1024} height={1536} unoptimized priority />
      </div>
    </div>
  );
}

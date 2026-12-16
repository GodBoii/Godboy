"use client";

import Image from "next/image";
import { createFlightArt } from "@/lib/flightArt";
import { measureFlight } from "@/lib/flightPath";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Flight() {
  const figure = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const visibility = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute("data-paused", !isIntersecting);
      }
    });
    document.querySelectorAll(".weather, .opening, .flyer").forEach(node => visibility.observe(node));
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const text = gsap.utils.toArray<HTMLElement>(".statement b");
      gsap.timeline({
        scrollTrigger: { trigger: ".statement", start: "top 88%", end: "bottom 80%", scrub: .35 },
      }).fromTo(text, { opacity: .72, webkitTextStrokeWidth: "0px" },
        { opacity: 1, webkitTextStrokeWidth: ".7px", stagger: .012, duration: .12 }, 0)
        .fromTo(text, { yPercent: 0 }, { yPercent: -6, duration: .08,
          stagger: { each: .012, repeat: 1, yoyo: true } }, 0);
      for (const heading of gsap.utils.toArray<HTMLElement>(".sky h2, footer h2")) {
        gsap.from(heading, { opacity: 0, y: 38, duration: .8, ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "top 95%" } });
      }
      const hero = figure.current;
      const sky = hero?.closest<HTMLElement>(".sky");
      const portrait = hero?.querySelector("img");
      const canvas = sky?.querySelector<HTMLCanvasElement>(".flight-art");
      const path = sky?.querySelector<SVGPathElement>(".route path");
      if (!sky || !hero || !portrait || !canvas || !path) return;

      const poses = new window.Image();
      const cloud = new window.Image();
      poses.src = "/media/prajwal-poses.webp";
      cloud.src = "/media/cloud.webp";
      let cancelled = false;
      let trigger: ScrollTrigger | undefined;
      void Promise.all([portrait.decode(), poses.decode(), cloud.decode()]).then(() => {
        if (cancelled) return;
        const draw = createFlightArt(canvas, portrait, poses, cloud);
        if (!draw) return;
        let position = measureFlight(sky, hero, path);
        const render = (self: ScrollTrigger) => {
          if (!position) return;
          const { x, y, size, angle, pose, land } = position(self.progress * (self.end - self.start));
          draw(pose);
          canvas.style.transform = `translate3d(${x}px,${y}px,0) rotate(${angle}deg) scale(${size / canvas.height}) translate(-50%,-50%)`;
          canvas.style.setProperty("--lift", `${-1.4 * (1 - land)}svh`);
          sky.toggleAttribute("data-flying", true);
        };
        trigger = ScrollTrigger.create({
          trigger: sky, start: "top top", end: "bottom top",
          onUpdate: render,
          onRefresh: self => {
            position = measureFlight(sky, hero, path);
            render(self);
          },
        });
        render(trigger);
      }).catch(error => {
        if (!cancelled) console.warn("Flight unavailable, keeping the original portrait", error);
      });
      return () => {
        cancelled = true;
        trigger?.kill();
        sky.removeAttribute("data-flying");
      };
    });
    return () => {
      visibility.disconnect();
      media.revert();
    };
  }, []);

  return (
    <div className="flight-track">
      <div className="flyer" ref={figure}>
        <Image src="/media/prajwal-flight.webp" alt="Prajwal in a black trench coat and black sneakers, in flight" width={1024} height={1536} unoptimized priority />
      </div>
      <canvas className="flight-art" aria-hidden="true" />
    </div>
  );
}

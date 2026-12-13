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
      }).fromTo(text, { color: "#506379", webkitTextStrokeWidth: "0px" },
        { color: "#131820", webkitTextStrokeWidth: ".7px", stagger: .012, duration: .12 }, 0)
        .fromTo(text, { yPercent: 0 }, { yPercent: -6, duration: .08,
          stagger: { each: .012, repeat: 1, yoyo: true } }, 0);
      for (const heading of gsap.utils.toArray<HTMLElement>(".sky h2, footer h2")) {
        gsap.from(heading, { opacity: 0, y: 38, duration: .8, ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "top 95%" } });
      }
      gsap.from(".stamp", { opacity: 0, y: 70, stagger: .12, duration: .8, ease: "power3.out",
        scrollTrigger: { trigger: ".postcards", start: "top 90%" } });
      const path = document.querySelector<SVGPathElement>(".route path");
      const plane = document.querySelector<SVGSVGElement>(".route svg:last-child");
      if (path && plane) {
        const length = path.getTotalLength();
        const place = (progress: number) => {
          const distance = progress * length;
          const point = path.getPointAtLength(distance);
          const before = path.getPointAtLength(distance - .2);
          const after = path.getPointAtLength(distance + .2);
          const angle = Math.atan2(after.y - before.y, after.x - before.x);
          plane.style.left = point.x + "%";
          plane.style.top = point.y + "%";
          plane.style.transform = `rotate(${angle + Math.PI / 4}rad)`;
        };
        const route = ScrollTrigger.create({
          trigger: ".route", start: "top 85%", end: "bottom 36%",
          onUpdate: self => place(self.progress),
        });
        place(route.progress);
      }
      gsap.from(".landing", { opacity: 0, y: -65, scale: .8,
        scrollTrigger: { trigger: "footer", start: "top 80%", end: "top 25%", scrub: true } });
    });
    media.add("(prefers-reduced-motion: no-preference) and (min-width: 901px)", () => {
      const fly = gsap.timeline({
        scrollTrigger: { trigger: ".flight-path", start: "top top", end: "bottom bottom", scrub: true },
        defaults: { ease: "sine.inOut" },
      });
      fly.to(figure.current, { x: "39vw", y: "-20svh", scale: .44, rotation: -25, duration: .7 })
        .to(figure.current, { y: "-8svh", rotation: 20, duration: .47 })
        .to(figure.current, { y: "-44svh", scale: .23, rotation: 46, opacity: 0, duration: .54 });
    });
    media.add("(prefers-reduced-motion: no-preference) and (max-width: 900px)", () => {
      gsap.to(figure.current, { y: "23svh", rotation: 19, scale: .53,
        scrollTrigger: { trigger: ".opening", start: "top top", end: "bottom top", scrub: true } });
    });
    return () => {
      visibility.disconnect();
      media.revert();
    };
  }, []);

  return (
    <div className="flight-track">
      <div className="flyer" ref={figure}>
        <Image src="/media/prajwal-flight.webp" alt="Prajwal in a black trench coat and black sneakers, floating with his arms open" width={1024} height={1536} unoptimized priority />
      </div>
    </div>
  );
}

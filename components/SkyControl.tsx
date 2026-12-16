"use client";

import { ChevronDown, MoonStar, Sun, Sunset } from "lucide-react";
import { useEffect, useState } from "react";
import { resolveSky, storageKey } from "@/lib/sky";

const clock = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

export function SkyControl() {
  const [choice, setChoice] = useState<string | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  const { mode, sky } = resolveSky(choice, now?.getHours() ?? 6);

  useEffect(() => {
    let timer: number;
    function tick() {
      window.clearTimeout(timer);
      const date = new Date();
      setNow(date);
      timer = window.setTimeout(tick, 60000 - date.getTime() % 60000);
    }
    const initial = window.requestAnimationFrame(() => {
      try {
        setChoice(localStorage.getItem(storageKey));
      } catch {
        // Storage can be disabled. The clock still runs.
      }
      tick();
    });
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.cancelAnimationFrame(initial);
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);

  useEffect(() => {
    if (now) document.documentElement.dataset.sky = sky;
  }, [sky, now]);

  function choose(value: string) {
    setChoice(value);
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // Keep the choice in memory for this visit.
    }
  }

  return (
    <label className="sky-control" title={`Sky mode · ${mode}`}>
      <span className="t-icon-swap" data-state={sky === "Night" ? "b" : "a"} aria-hidden="true">
        <span className="t-icon" data-icon="a">{sky === "Afternoon" ? <Sunset /> : <Sun />}</span>
        <span className="t-icon" data-icon="b"><MoonStar /></span>
      </span>
      <span>{now ? clock.format(now) : "Auto"}</span>
      <ChevronDown size={13} aria-hidden="true" />
      <select aria-label="Sky mode" disabled={!now} value={mode} onChange={event => choose(event.target.value)}>
        <option>Auto</option>
        <option>Day</option>
        <option>Afternoon</option>
        <option>Night</option>
      </select>
    </label>
  );
}

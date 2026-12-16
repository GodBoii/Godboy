"use client";

import { Check, ChevronDown, Clock3, MoonStar, Sun, Sunset } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { localPeriod } from "@/lib/sky";

const icons = { Auto: Clock3, Day: Sun, Afternoon: Sunset, Night: MoonStar };
type Mode = keyof typeof icons;
const modes: Mode[] = ["Auto", "Day", "Afternoon", "Night"];
const clock = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

export function SkyControl() {
  const [choice, setChoice] = useState<{ mode: Mode; until: number } | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const period = now && localPeriod(now);
  const mode = choice && choice.until === period?.until ? choice.mode : "Auto";
  const sky = mode === "Auto" ? period?.sky : mode;

  useEffect(() => {
    let timer: number;
    function tick() {
      window.clearTimeout(timer);
      const date = new Date();
      setNow(date);
      timer = window.setTimeout(tick, 60000 - date.getTime() % 60000);
    }
    timer = window.setTimeout(tick, 0);
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("pageshow", tick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("pageshow", tick);
    };
  }, []);

  useEffect(() => {
    if (sky) document.documentElement.dataset.sky = sky;
  }, [sky]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (event.target instanceof Node && !panel.current?.contains(event.target)
          && !trigger.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <div className="sky-picker" onKeyDown={event => {
      if (event.key === "Escape" && open) close();
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      setOpen(true);
      const buttons = Array.from(panel.current?.querySelectorAll("button") ?? []);
      const index = buttons.findIndex(button => button === event.target);
      const next = index < 0 ? modes.indexOf(mode) : (index + (event.key === "ArrowUp" ? -1 : 1) + modes.length) % modes.length;
      if (open) buttons[next]?.focus();
      else requestAnimationFrame(() => buttons[next]?.focus());
    }}>
      <button className="sky-control" ref={trigger} aria-expanded={open} aria-controls="sky-options"
        aria-label={`Sky mode, ${mode}, ${now ? clock.format(now) : "local time"}`}
        onClick={() => setOpen(!open)}>
        <span className="t-icon-swap" data-state={sky === "Night" ? "b" : "a"} aria-hidden="true">
          <span className="t-icon" data-icon="a">{sky === "Afternoon" ? <Sunset /> : <Sun />}</span>
          <span className="t-icon" data-icon="b"><MoonStar /></span>
        </span>
        <span>{now ? clock.format(now) : "Auto"}</span>
        <ChevronDown size={13} aria-hidden="true" />
      </button>
      <div ref={panel} className="sky-options" id="sky-options" role="group" aria-label="Sky mode" inert={!open}>
        {modes.map(item => {
          const Icon = icons[item];
          return (
            <button key={item} aria-pressed={mode === item} onClick={() => {
              setChoice(item === "Auto" ? null : { mode: item, until: localPeriod(new Date()).until });
              close();
            }}>
              <Icon size={18} aria-hidden="true" />{item}
              {mode === item && <Check size={16} aria-hidden="true" />}
            </button>
          );
        })}
        <p>{mode === "Auto" ? "Local time" : "Auto resumes"} · {period && now && clock.format(mode === "Auto" ? now : period.until)}</p>
      </div>
    </div>
  );
}

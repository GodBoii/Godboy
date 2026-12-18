"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";

const id = "G-YGNMFVRW8Q";
const key = "public-analytics-v1";
declare global {
  interface Window {
    dataLayer?: IArguments[];
    "ga-disable-G-YGNMFVRW8Q"?: boolean;
  }
}

function gtag(..._args: unknown[]) {
  (window.dataLayer ??= []).push(arguments);
}

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener("portfolio-consent", notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("portfolio-consent", notify);
  };
}

function readChoice() {
  if (location.hostname !== "godboy.dpdns.org" ||
      ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) return undefined;
  try { return localStorage.getItem(key); } catch { return undefined; }
}

export function PortfolioAnalytics() {
  const path = usePathname();
  const saved = useSyncExternalStore(subscribe, readChoice, () => undefined);
  const [editing, setEditing] = useState(false);
  const choice = editing ? null : saved;
  useEffect(() => {
    if (choice !== "yes" || !/^\/(?:studio|work(?:\/[a-z0-9-]+)?)?$/.test(path)) return;
    window["ga-disable-G-YGNMFVRW8Q"] = false;
    if (!document.getElementById(id)) {
      gtag("js", new Date());
      gtag("config", id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
      const script = document.createElement("script");
      script.id = id;
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
      document.head.append(script);
    }
    gtag("event", "page_view", { send_to: id, page_location: location.origin + path, page_referrer: "" });
    return () => { window["ga-disable-G-YGNMFVRW8Q"] = true; };
  }, [choice, path]);

  function save(value: "yes" | "no") {
    try { localStorage.setItem(key, value); } catch { return; }
    window.dispatchEvent(new Event("portfolio-consent")); setEditing(false);
  }
  if (choice === undefined) return null;
  if (choice === "yes" || choice === "no") {
    return (
      <button type="button" style={{ minHeight: 32, textDecoration: "underline" }} onClick={() => setEditing(true)}>
        Analytics settings
      </button>
    );
  }
  return createPortal(
    <aside aria-label="Analytics preferences" style={{position:"fixed", bottom:12, left:12, zIndex:9999, background:"#18181b", color:"#fff", padding:"8px 12px", borderRadius:10, maxWidth:"min(310px,90vw)", font:"13px/1.5 system-ui"}}>
      <p>Allow Google Analytics cookies to measure visits to this portfolio?</p>
      <button style={{marginRight:20, textDecoration:"underline"}} onClick={() => save("yes")}>Allow</button>
      <button style={{textDecoration:"underline"}} onClick={() => save("no")}>Decline</button>
    </aside>,
    document.body
  );
}

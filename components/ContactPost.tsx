"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Github, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { footerSocials } from "@/data/site";
import styles from "./ContactPost.module.css";

function AppIcon({ name }: { name: string }) {
  switch (name) {
    case "Instagram": return <Instagram />;
    case "LinkedIn": return <Linkedin />;
    case "GitHub": return <Github />;
    case "Twitter": return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M2 2h6.4l5 6.7L19.3 2H22l-7.4 8.3L22.5 22h-6.3l-5.7-7.8L3.6 22H1l8.3-9.4L2 2Zm3.5 1.8 11.6 16.4h2L7.5 3.8Z" />
      </svg>
    );
    case "Threads": return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M20 8C18 1 9 1 5.7 5.2 2.5 9 3 17 7.3 20c4 3 12.2 1.3 12.2-4 0-5.8-11-6-11-1.6 0 3.4 6.7 4 6.7-2.6 0-5.4-4.8-5.7-6.4-3.2" />
      </svg>
    );
    default: return <Mail />;
  }
}

export function ContactPost() {
  const [socials, setSocials] = useState(false);
  const turn = () => setSocials(current => !current);
  return (
    <article className={styles.card} aria-label="Get in touch" aria-roledescription="carousel"
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          event.currentTarget.querySelector("button")?.focus({ preventScroll: true });
          turn();
        }
      }}>
      <div className={styles.heading}>
        <span className="profile-photo" />
        <strong>Get in touch</strong>
        <span className={styles.count}>{socials ? "2" : "1"} / 2</span>
      </div>
      <div className={styles.page} key={Number(socials)}>
        {socials ? (
          <div className={styles.apps}>
            {footerSocials.map(({ label, href }) => (
              <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" key={label}>
                <span aria-hidden="true" data-app={label}><AppIcon name={label} /></span>
                {label === "Twitter" ? "X" : label}
              </a>
            ))}
          </div>
        ) : (
          <>
            <Image className={styles.photo} src="/photos/seated.webp" width={960} height={1280} unoptimized
              alt="Prajwal seated beside a lamp and framed print" />
            <div className={styles.info}>
              <span><MapPin size={17} />Navi Mumbai</span>
              <a href="tel:+919619039912"><Phone size={16} />9619039912</a>
            </div>
          </>
        )}
      </div>
      <div className={styles.turn}>
        <button aria-label="Previous contact page" onClick={turn}><ChevronLeft /></button>
        <span className={styles.dots} aria-live="polite">
          <span className="sr-only">{socials ? "Social links, page 2 of 2" : "Contact details, page 1 of 2"}</span>
          <i data-current={!socials} /><i data-current={socials} />
        </span>
        <button aria-label="Next contact page" onClick={turn}><ChevronRight /></button>
      </div>
    </article>
  );
}

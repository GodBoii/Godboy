"use client";

import { useRef } from "react";
import { Play, X } from "lucide-react";

export function ShowreelModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  function open() {
    dialog.current?.showModal();
    void video.current?.play().catch(() => {
      // Native controls remain available if autoplay is blocked.
      video.current?.focus();
    });
  }

  return (
    <>
      <button className="play" onClick={open}>
        <span><Play fill="currentColor" size={16} /></span> Watch showreel
      </button>
      <dialog ref={dialog} aria-label="Aetheria showreel" onClose={() => video.current?.pause()}>
        <form method="dialog"><button aria-label="Close showreel"><X /></button></form>
        <video ref={video} src="/media/aehteriaai-website.mp4" preload="none" muted playsInline controls />
      </dialog>
    </>
  );
}

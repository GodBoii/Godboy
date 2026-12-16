"use client";

import { useRef } from "react";
import { Play, X } from "lucide-react";

export function ShowreelModal() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button className="play" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <span><Play fill="currentColor" size={16} /></span> Watch showreel
      </button>
      <dialog ref={dialog} className="shy" aria-labelledby="shy-message"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <form method="dialog"><button aria-label="Close showreel"><X /></button></form>
        <div>
          <pre aria-hidden="true">{String.raw`
    /\_/\
   ( >.< )
   / > < \
  (___|___)`}</pre>
          <span id="shy-message">Im shy</span>
        </div>
      </dialog>
    </>
  );
}

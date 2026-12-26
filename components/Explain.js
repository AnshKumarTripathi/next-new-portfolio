"use client";

import { useEffect, useId, useRef, useState } from "react";
import { getMeaning, termSplitter } from "@/lib/glossary";

function Term({ word, meaning }) {
  const id = useId();
  const termRef = useRef(null);
  const bubbleRef = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const bubble = bubbleRef.current;
    const close = () => setOpen(false);
    const onKeyDown = (e) => e.key === "Escape" && close();
    const onPointerDown = (e) => !termRef.current?.contains(e.target) && close();

    // A popover sits above every card, so nothing can cover or clip it.
    bubble.showPopover();
    const place = () => {
      const term = termRef.current.getClientRects()[0];
      const { width, height } = bubble.getBoundingClientRect();
      const maxLeft = document.documentElement.clientWidth - width - 8;
      const above = term.top - height;
      bubble.style.left = `${Math.max(8, Math.min(term.left, maxLeft))}px`;
      bubble.style.top = `${above > 64 ? above : term.bottom}px`;
    };
    place();

    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("scroll", place);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      if (bubble.isConnected) bubble.hidePopover();
    };
  }, [open]);

  return (
    <span
      ref={termRef}
      className="term"
      tabIndex={0}
      aria-describedby={id}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onClick={() => setOpen(true)}
    >
      {word}
      <span ref={bubbleRef} id={id} role="tooltip" popover="manual" className="term-bubble">
        {meaning}
      </span>
    </span>
  );
}

export default function Explain({ text }) {
  return text
    .split(termSplitter)
    .map((part, index) =>
      index % 2 ? <Term key={index} word={part} meaning={getMeaning(part)} /> : part
    );
}

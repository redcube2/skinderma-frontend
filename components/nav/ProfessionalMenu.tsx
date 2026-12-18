"use client";

import { useId, useRef, useState } from "react";
import type { ReactNode } from "react";

export default function ProfessionalMenu({
  label, children, className,
}: { label: ReactNode; children: ReactNode; className: string }) {
  const panel = useId();
  const button = useRef<HTMLButtonElement>(null);
  const [mode, setMode] = useState<"hover" | "active" | null>(null);
  const open = mode !== null;
  return (
    <div
      className="relative"
      onPointerEnter={e => { if (e.pointerType === "mouse" && !open) setMode("hover"); }}
      onPointerLeave={e => {
        if (e.pointerType === "mouse" && (mode === "hover" || !e.currentTarget.contains(document.activeElement))) setMode(null);
      }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMode(null); }}
      onKeyDown={e => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          setMode(null);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button} type="button" className={className}
        aria-controls={panel} aria-expanded={open}
        onClick={() => setMode(mode === "active" ? null : "active")}
      >
        {label}
      </button>
      <div id={panel} hidden={!open} className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3">
        {children}
      </div>
    </div>
  );
}

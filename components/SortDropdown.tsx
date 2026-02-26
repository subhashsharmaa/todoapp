"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowUpDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Sort } from "@/types/todo";

const options: Sort[] = ["Newest", "Oldest", "Due Date", "Priority"];

type Props = {
  value: Sort;
  onChange: (v: Sort) => void;
};

export default function SortDropdown({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const el = rootRef.current;
      if (!el) return;
      if (e.target instanceof Node && !el.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <motion.button
        type="button"
        onClick={() => setOpen((s) => !s)}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        className="flex w-full items-center justify-between gap-2 rounded-2xl border border-border bg-panel2/70 px-3 py-2 text-sm text-text transition hover:bg-panel2 md:w-56"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2">
          <ArrowUpDown className="h-4 w-4 text-muted/80" />
          Sort: <span className="text-text">{value}</span>
        </span>
        <ChevronDown className="h-4 w-4 text-muted/80" />
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 6, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute right-0 z-20 mt-2 w-full overflow-hidden rounded-2xl border border-border bg-panel shadow-soft ring-1 ring-border/30 backdrop-blur-xl md:w-56"
            role="menu"
          >
            {options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={[
                  "flex w-full items-center justify-between px-3 py-2 text-sm transition",
                  "text-muted hover:bg-panel2/70 hover:text-text",
                  opt === value ? "bg-panel2/70 text-text" : ""
                ].join(" ")}
                role="menuitem"
              >
                <span>{opt}</span>
                {opt === value ? <span className="text-[11px] text-muted/80">Selected</span> : null}
              </button>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
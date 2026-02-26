"use client";

import { motion } from "framer-motion";
import type { Filter } from "@/types/todo";

const items: Filter[] = ["All", "Active", "Completed"];

type Props = {
  value: Filter;
  onChange: (v: Filter) => void;
  activeCount: number;
  disabled?: boolean;
};

export default function FilterBar({ value, onChange, activeCount, disabled }: Props) {
  return (
    <div className="rounded-2xl border border-border bg-panel2 p-1 shadow-sm ring-1 ring-border/40">
      <div className="relative grid grid-cols-3">
        <motion.div
          layout
          className="absolute inset-y-0 my-1 rounded-2xl bg-accent/20"
          style={{
            width: "calc(100% / 3)",
            left: value === "All" ? "0%" : value === "Active" ? "33.333%" : "66.666%"
          }}
          transition={{ type: "spring", stiffness: 420, damping: 32 }}
        />
        {items.map((k) => (
          <button
            key={k}
            type="button"
            disabled={disabled}
            onClick={() => onChange(k)}
            className={[
              "relative z-10 rounded-2xl px-3 py-2 text-sm transition",
              "text-muted hover:text-text",
              value === k ? "text-text" : "",
              disabled ? "cursor-not-allowed opacity-60" : ""
            ].join(" ")}
          >
            {k}
            {k === "Active" ? (
              <span className="ml-2 rounded-full border border-border bg-panel/60 px-2 py-0.5 text-[11px] text-muted">
                {activeCount}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  );
}
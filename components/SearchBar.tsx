"use client";

import { Search } from "lucide-react";

type Props = {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
};

export default function SearchBar({ value, onChange, disabled }: Props) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-border bg-panel2 px-3 py-2 shadow-sm ring-1 ring-border/40">
      <Search className="h-4 w-4 text-muted/80" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder="Search by title…"
        className="w-full bg-transparent text-sm text-text placeholder:text-muted/60 outline-none disabled:cursor-not-allowed"
        aria-label="Search todos"
      />
    </div>
  );
}
"use client";

import { motion } from "framer-motion";
import { Plus, Calendar, Flag } from "lucide-react";
import { useMemo, useState } from "react";
import type { Priority } from "@/types/todo";

type Props = {
  onAdd: (payload: {
    title: string;
    description?: string;
    priority: Priority;
    dueDate?: string;
    dueTime?: string;
  }) => { ok: true } | { ok: false; reason: string };
  disabled?: boolean;
};

const priorities: Priority[] = ["Low", "Medium", "High"];

export default function TodoInput({ onAdd, disabled }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [dueDate, setDueDate] = useState<string>("");
  const [dueTime, setDueTime] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const canSubmit = useMemo(() => title.trim().length > 0 && !disabled, [title, disabled]);

  function submit() {
    const res = onAdd({
      title,
      description: description.trim() ? description : undefined,
      priority,
      dueDate: dueDate || undefined,
      dueTime: dueTime || undefined
    });

    if (!res.ok) {
      setError(res.reason);
      return;
    }

    setError(null);
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setDueTime("");
  }

  return (
    <div className="rounded-2xl border border-border/20 bg-panel2 p-4 shadow-sm ring-1 ring-border/20">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-6">
          <label className="mb-1 block text-xs font-medium text-muted/80">Title</label>
          <input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && canSubmit) submit();
            }}
            disabled={disabled}
            placeholder="Add a task…"
            className="w-full rounded-2xl border border-border/20 bg-panel px-3 py-2 text-sm text-text placeholder:text-muted/60 outline-none transition focus:border-accent/40 disabled:cursor-not-allowed disabled:opacity-60"
            aria-label="Todo title"
          />
        </div>

        <div className="md:col-span-6">
          <label className="mb-1 block text-xs font-medium text-muted/80">Description (optional)</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={disabled}
            placeholder="Short notes…"
            className="w-full rounded-2xl border border-border/20 bg-panel px-3 py-2 text-sm text-text placeholder:text-muted/60 outline-none transition focus:border-accent/40 disabled:cursor-not-allowed disabled:opacity-60"
            aria-label="Todo description"
          />
        </div>

        <div className="md:col-span-4">
          <label className="mb-1 flex items-center gap-2 text-xs font-medium text-muted/80">
            <Flag className="h-3.5 w-3.5" /> Priority
          </label>

          <div className="grid grid-cols-3 gap-2">
            {priorities.map((p) => (
              <button
                key={p}
                type="button"
                disabled={disabled}
                onClick={() => setPriority(p)}
                className={[
                  "rounded-2xl border px-3 py-2 text-xs font-medium transition shadow-sm ring-1",
                  "border-border/20 bg-panel text-muted hover:bg-panel2 hover:text-text ring-border/10",
                  p === priority
                    ? p === "High"
                      ? "bg-danger/18 text-danger border-danger/30 ring-danger/20"
                      : p === "Medium"
                        ? "bg-accent/22 text-text border-accent/35 ring-accent/20"
                        : "bg-success/18 text-success border-success/30 ring-success/20"
                    : "",
                  disabled ? "cursor-not-allowed opacity-60" : ""
                ].join(" ")}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-5">
          <label className="mb-1 flex items-center gap-2 text-xs font-medium text-muted/80">
            <Calendar className="h-3.5 w-3.5" /> Due (optional)
          </label>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              disabled={disabled}
              className="w-full rounded-2xl border border-border/20 bg-panel px-3 py-2 text-sm text-text outline-none transition focus:border-accent/40 disabled:cursor-not-allowed disabled:opacity-60"
              aria-label="Todo due date"
            />
            <input
              type="time"
              value={dueTime}
              onChange={(e) => setDueTime(e.target.value)}
              disabled={disabled}
              className="w-full rounded-2xl border border-border/20 bg-panel px-3 py-2 text-sm text-text outline-none transition focus:border-accent/40 disabled:cursor-not-allowed disabled:opacity-60"
              aria-label="Todo due time"
            />
          </div>
        </div>

        <div className="md:col-span-3 md:flex md:items-end">
          <motion.button
            type="button"
            onClick={submit}
            disabled={!canSubmit}
            whileHover={canSubmit ? { y: -1 } : {}}
            whileTap={canSubmit ? { scale: 0.98 } : {}}
            className={[
              "mt-2 inline-flex h-10 w-full items-center justify-center gap-2 rounded-2xl border px-4 text-sm font-medium transition shadow-sm ring-1",
              canSubmit
                ? "border-accent/35 bg-accent/22 text-text hover:bg-accent/28 ring-accent/20"
                : "border-border/20 bg-panel text-muted/60 ring-border/10",
              "md:mt-0"
            ].join(" ")}
          >
            <Plus className="h-4 w-4" />
            Add
          </motion.button>
        </div>
      </div>

      {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
    </div>
  );
}
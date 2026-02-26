"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Pencil, Trash2, Calendar, Flag, X, Save, Clock } from "lucide-react";
import { useMemo, useState } from "react";
import type { Priority, Todo } from "@/types/todo";
import { formatDueLabel, formatTimeLabel, isOverdue } from "@/utils/date";

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (payload: {
    id: string;
    title: string;
    description?: string;
    priority: Priority;
    dueDate?: string;
    dueTime?: string;
  }) => { ok: true } | { ok: false; reason: string };
};

function priorityStyles(p: Priority, completed: boolean): { dot: string; pill: string } {
  const base = completed ? "opacity-90" : "opacity-100";

  if (p === "High") {
    return {
      dot: `bg-danger ${base}`,
      pill: completed ? "bg-danger/22 text-danger border-danger/35" : "bg-danger/18 text-danger border-danger/30"
    };
  }

  if (p === "Medium") {
    return {
      dot: `bg-accent ${base}`,
      pill: completed ? "bg-accent/26 text-text border-accent/35" : "bg-accent/22 text-text border-accent/35"
    };
  }

  return {
    dot: `bg-success ${base}`,
    pill: completed ? "bg-success/20 text-success border-success/35" : "bg-success/18 text-success border-success/30"
  };
}

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }: Props) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description ?? "");
  const [priority, setPriority] = useState<Priority>(todo.priority);
  const [dueDate, setDueDate] = useState<string>(todo.dueDate ?? "");
  const [dueTime, setDueTime] = useState<string>(todo.dueTime ?? "");
  const [error, setError] = useState<string | null>(null);

  const styles = useMemo(() => priorityStyles(todo.priority, todo.completed), [todo.priority, todo.completed]);
  const overdue = isOverdue(todo.dueDate, todo.completed);

  function startEdit() {
    setEditing(true);
    setTitle(todo.title);
    setDescription(todo.description ?? "");
    setPriority(todo.priority);
    setDueDate(todo.dueDate ?? "");
    setDueTime(todo.dueTime ?? "");
    setError(null);
  }

  function cancelEdit() {
    setEditing(false);
    setError(null);
  }

  function save() {
    const res = onUpdate({
      id: todo.id,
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
    setEditing(false);
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0, marginTop: 0, marginBottom: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={[
        "group rounded-2xl border border-border/20 bg-panel shadow-sm ring-1 ring-border/15 p-4",
        overdue ? "ring-danger/20 border-danger/25" : ""
      ].join(" ")}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          type="button"
          onClick={() => onToggle(todo.id)}
          className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl border border-border/20 bg-panel2 shadow-sm ring-1 ring-border/15 transition hover:bg-panel"
          aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
        >
          <AnimatePresence initial={false} mode="popLayout">
            {todo.completed ? (
              <motion.div
                key="checked"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ type: "spring", stiffness: 520, damping: 28 }}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/26 ring-1 ring-accent/25"
              >
                <Check className="h-4 w-4 text-text" />
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ scale: 0.98, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-8 w-8 rounded-xl border border-border/20 bg-panel"
              />
            )}
          </AnimatePresence>
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className={["h-2 w-2 rounded-full", styles.dot].join(" ")} aria-hidden />

                <h3 className={["truncate text-sm font-semibold", todo.completed ? "text-muted/70 line-through" : "text-text"].join(" ")}>
                  {todo.title}
                </h3>

                <span
                  className={[
                    "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px]",
                    "shadow-sm ring-1 ring-border/10",
                    styles.pill
                  ].join(" ")}
                >
                  <Flag className="mr-1 h-3 w-3 opacity-80" />
                  {todo.priority}
                </span>

                {todo.dueDate ? (
                  <span
                    className={[
                      "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] shadow-sm ring-1",
                      overdue
                        ? "border-danger/35 bg-danger/10 text-danger ring-danger/20"
                        : "border-border/20 bg-panel2 text-muted ring-border/10"
                    ].join(" ")}
                    title={overdue ? "Overdue" : "Due date"}
                  >
                    <Calendar className="mr-1 h-3 w-3 opacity-80" />
                    {formatDueLabel(todo.dueDate)}
                  </span>
                ) : null}

                {todo.dueTime ? (
                  <span
                    className="inline-flex items-center rounded-full border border-border/20 bg-panel2 px-2 py-0.5 text-[11px] text-muted shadow-sm ring-1 ring-border/10"
                    title="Time"
                  >
                    <Clock className="mr-1 h-3 w-3 opacity-80" />
                    {formatTimeLabel(todo.dueTime)}
                  </span>
                ) : null}
              </div>

              {todo.description ? (
                <p className={["mt-1 text-sm", todo.completed ? "text-muted/60" : "text-muted"].join(" ")}>
                  {todo.description}
                </p>
              ) : null}

              <p className="mt-2 text-[11px] text-muted/70">
                Created {new Date(todo.createdAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
              </p>
            </div>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition">
              <motion.button
                type="button"
                onClick={startEdit}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-border/20 bg-panel2 text-text transition hover:bg-panel shadow-sm ring-1 ring-border/10"
                aria-label="Edit task"
              >
                <Pencil className="h-4 w-4" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => onDelete(todo.id)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-border/20 bg-panel2 text-text transition hover:bg-danger/10 hover:text-danger shadow-sm ring-1 ring-border/10"
                aria-label="Delete task"
              >
                <Trash2 className="h-4 w-4" />
              </motion.button>
            </div>
          </div>

          {/* Edit Panel */}
          <AnimatePresence>
            {editing ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="mt-3 overflow-hidden rounded-2xl border border-border/20 bg-panel2 shadow-sm ring-1 ring-border/15"
              >
                <div className="p-3">
                  <div className="grid grid-cols-1 gap-2 md:grid-cols-12">
                    <div className="md:col-span-6">
                      <label className="mb-1 block text-xs font-medium text-muted/80">Title</label>
                      <input
                        value={title}
                        onChange={(e) => {
                          setTitle(e.target.value);
                          if (error) setError(null);
                        }}
                        className="w-full rounded-2xl border border-border/20 bg-panel px-3 py-2 text-sm text-text outline-none transition focus:border-accent/40"
                      />
                    </div>

                    <div className="md:col-span-6">
                      <label className="mb-1 block text-xs font-medium text-muted/80">Description</label>
                      <input
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full rounded-2xl border border-border/20 bg-panel px-3 py-2 text-sm text-text outline-none transition focus:border-accent/40"
                      />
                    </div>

                    <div className="md:col-span-4">
                      <label className="mb-1 block text-xs font-medium text-muted/80">Priority</label>
                      <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value as Priority)}
                        className="w-full rounded-2xl border border-border/20 bg-panel px-3 py-2 text-sm text-text outline-none transition focus:border-accent/40"
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                    </div>

                    <div className="md:col-span-5">
                      <label className="mb-1 block text-xs font-medium text-muted/80">Due</label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="date"
                          value={dueDate}
                          onChange={(e) => setDueDate(e.target.value)}
                          className="w-full rounded-2xl border border-border/20 bg-panel px-3 py-2 text-sm text-text outline-none transition focus:border-accent/40"
                        />
                        <input
                          type="time"
                          value={dueTime}
                          onChange={(e) => setDueTime(e.target.value)}
                          className="w-full rounded-2xl border border-border/20 bg-panel px-3 py-2 text-sm text-text outline-none transition focus:border-accent/40"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-3">
                      <div className="flex w-full flex-col gap-2 md:flex-row md:items-end md:justify-end">
                        <motion.button
                          type="button"
                          onClick={cancelEdit}
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-border/20 bg-panel px-3 text-sm text-text transition hover:bg-panel2 shadow-sm ring-1 ring-border/10 md:w-auto"
                        >
                          <X className="h-4 w-4" />
                          Cancel
                        </motion.button>

                        <motion.button
                          type="button"
                          onClick={save}
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-accent/35 bg-accent/22 px-3 text-sm font-medium text-text transition hover:bg-accent/28 shadow-sm ring-1 ring-accent/20 md:w-auto"
                        >
                          <Save className="h-4 w-4" />
                          Save
                        </motion.button>
                      </div>
                    </div>
                  </div>

                  {error ? <p className="mt-2 text-sm text-danger">{error}</p> : null}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
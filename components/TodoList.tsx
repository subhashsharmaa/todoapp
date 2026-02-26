"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCheck, ListX, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { Priority, Todo } from "@/types/todo";
import TodoItem from "@/components/TodoItem";
import ConfirmModal from "@/components/ConfirmModal";

type Props = {
  isHydrated: boolean;
  todos: Todo[];
  view: { raw: Todo[]; filtered: Todo[]; visible: Todo[] };
  stats: { total: number; active: number; completed: number };
  onToggle: (id: string) => void;
  onUpdate: (payload: {
    id: string;
    title: string;
    description?: string;
    priority: Priority;
    dueDate?: string;
    dueTime?: string;
  }) => { ok: true } | { ok: false; reason: string };
  onDelete: (id: string) => void;
  onClearCompleted: () => void;
  onDeleteAll: () => void;
  onBulkComplete: (completed: boolean) => void;
};

export default function TodoList({
  isHydrated,
  todos,
  view,
  stats,
  onToggle,
  onUpdate,
  onDelete,
  onClearCompleted,
  onDeleteAll,
  onBulkComplete
}: Props) {
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [confirmClearCompleted, setConfirmClearCompleted] = useState(false);

  const emptyLabel = useMemo(() => {
    if (!isHydrated) return "Loading your tasks…";
    if (view.raw.length === 0) return "No tasks yet. Add your first one above.";
    if (view.filtered.length === 0) return "Nothing matches this view. Try a different filter/search.";
    if (todos.length === 0) return "No tasks to show.";
    return "";
  }, [isHydrated, view.raw.length, view.filtered.length, todos.length]);

  const hasAny = stats.total > 0;
  const hasCompleted = stats.completed > 0;

  return (
    <div className="rounded-2xl border border-border/20 bg-panel2 shadow-sm ring-1 ring-border/20 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/15 bg-panel px-4 py-3">
        <div className="text-sm text-muted">
          <span className="text-text">{stats.active}</span> left
          <span className="mx-2 text-muted/60">•</span>
          <span className="text-text">{stats.total}</span> total
        </div>

        <div className="flex flex-wrap gap-2">
          <motion.button
            type="button"
            onClick={() => onBulkComplete(true)}
            disabled={!hasAny || !isHydrated}
            whileHover={hasAny && isHydrated ? { y: -1 } : {}}
            whileTap={hasAny && isHydrated ? { scale: 0.98 } : {}}
            className={[
              "inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm transition shadow-sm ring-1",
              hasAny && isHydrated
                ? "border-border/20 bg-panel text-text hover:bg-panel2 ring-border/10"
                : "border-border/15 bg-panel text-muted/60 opacity-70 ring-border/10"
            ].join(" ")}
          >
            <CheckCheck className="h-4 w-4" />
            Mark all complete
          </motion.button>

          <motion.button
            type="button"
            onClick={() => onBulkComplete(false)}
            disabled={!hasAny || !isHydrated}
            whileHover={hasAny && isHydrated ? { y: -1 } : {}}
            whileTap={hasAny && isHydrated ? { scale: 0.98 } : {}}
            className={[
              "inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm transition shadow-sm ring-1",
              hasAny && isHydrated
                ? "border-border/20 bg-panel text-text hover:bg-panel2 ring-border/10"
                : "border-border/15 bg-panel text-muted/60 opacity-70 ring-border/10"
            ].join(" ")}
          >
            <ListX className="h-4 w-4" />
            Mark all active
          </motion.button>

          <motion.button
            type="button"
            onClick={() => setConfirmClearCompleted(true)}
            disabled={!hasCompleted || !isHydrated}
            whileHover={hasCompleted && isHydrated ? { y: -1 } : {}}
            whileTap={hasCompleted && isHydrated ? { scale: 0.98 } : {}}
            className={[
              "inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm transition shadow-sm ring-1",
              hasCompleted && isHydrated
                ? "border-border/20 bg-panel text-text hover:bg-panel2 ring-border/10"
                : "border-border/15 bg-panel text-muted/60 opacity-70 ring-border/10"
            ].join(" ")}
          >
            <Trash2 className="h-4 w-4" />
            Clear completed
          </motion.button>

          <motion.button
            type="button"
            onClick={() => setConfirmClearAll(true)}
            disabled={!hasAny || !isHydrated}
            whileHover={hasAny && isHydrated ? { y: -1 } : {}}
            whileTap={hasAny && isHydrated ? { scale: 0.98 } : {}}
            className={[
              "inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm transition shadow-sm ring-1",
              hasAny && isHydrated
                ? "border-danger/30 bg-danger/15 text-danger hover:bg-danger/20 ring-danger/20"
                : "border-border/15 bg-panel text-muted/60 opacity-70 ring-border/10"
            ].join(" ")}
          >
            <Trash2 className="h-4 w-4" />
            Delete all
          </motion.button>
        </div>
      </div>

      <div className="p-4">
        {!isHydrated || todos.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border border-border/20 bg-panel p-6 text-center shadow-sm ring-1 ring-border/15"
          >
            <p className="text-sm text-muted">{emptyLabel}</p>
          </motion.div>
        ) : (
          <motion.div layout className="space-y-3">
            <AnimatePresence initial={false}>
              {todos.map((t) => (
                <TodoItem key={t.id} todo={t} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <ConfirmModal
        open={confirmClearCompleted}
        title="Clear completed tasks?"
        description="This will remove all completed tasks. You can’t undo this action."
        confirmText="Clear completed"
        danger
        onConfirm={onClearCompleted}
        onClose={() => setConfirmClearCompleted(false)}
      />

      <ConfirmModal
        open={confirmClearAll}
        title="Delete all tasks?"
        description="This will permanently remove every task in your list."
        confirmText="Delete all"
        danger
        onConfirm={onDeleteAll}
        onClose={() => setConfirmClearAll(false)}
      />
    </div>
  );
}
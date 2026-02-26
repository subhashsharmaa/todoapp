"use client";

import { useCallback, useMemo, useState } from "react";
import type { Filter, Sort, Todo, Priority } from "@/types/todo";
import { STORAGE_KEY } from "@/lib/constants";
import { createId } from "@/utils/id";
import { useLocalStorage } from "@/hooks/useLocalStorage";

type PersistedState = { todos: Todo[] };

type AddPayload = {
  title: string;
  description?: string;
  priority: Priority;
  dueDate?: string;
  dueTime?: string;
};

type UpdatePayload = {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  dueDate?: string;
  dueTime?: string;
};

type ViewModel = {
  raw: Todo[];
  filtered: Todo[];
  visible: Todo[];
};

function clampTitle(input: string): string {
  return input.trim().replace(/\s+/g, " ").slice(0, 120);
}

function clampDesc(input: string | undefined): string | undefined {
  if (!input) return undefined;
  const t = input.trim().replace(/\s+/g, " ");
  return t.length ? t.slice(0, 360) : undefined;
}

function normalizeYMD(d: string | undefined): string | undefined {
  if (!d) return undefined;
  return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : undefined;
}

function normalizeHM(t: string | undefined): string | undefined {
  if (!t) return undefined;
  return /^\d{2}:\d{2}$/.test(t) ? t : undefined;
}

function sortTodos(list: Todo[], sort: Sort): Todo[] {
  const copy = [...list];

  if (sort === "Newest") return copy.sort((a, b) => b.createdAt - a.createdAt);
  if (sort === "Oldest") return copy.sort((a, b) => a.createdAt - b.createdAt);

  if (sort === "Due Date") {
    return copy.sort((a, b) => {
      const ad = a.dueDate ?? "9999-12-31";
      const bd = b.dueDate ?? "9999-12-31";
      if (ad !== bd) return ad < bd ? -1 : 1;
      // if same date, sort by time if exists
      const at = a.dueTime ?? "99:99";
      const bt = b.dueTime ?? "99:99";
      if (at !== bt) return at < bt ? -1 : 1;
      return b.createdAt - a.createdAt;
    });
  }

  const rank: Record<Priority, number> = { High: 0, Medium: 1, Low: 2 };
  return copy.sort((a, b) => {
    const r = rank[a.priority] - rank[b.priority];
    if (r !== 0) return r;
    return b.createdAt - a.createdAt;
  });
}

export function useTodos() {
  const { value, setValue, isHydrated } = useLocalStorage<PersistedState>(STORAGE_KEY, { todos: [] });

  const [filter, setFilter] = useState<Filter>("All");
  const [sort, setSort] = useState<Sort>("Newest");
  const [search, setSearch] = useState("");

  const todos = useMemo<Todo[]>(() => (value?.todos ?? []).map((t) => t), [value?.todos]);

  const stats = useMemo(() => {
    const completed = todos.filter((t) => t.completed).length;
    const active = todos.length - completed;
    return { total: todos.length, active, completed };
  }, [todos]);

  const view = useMemo<ViewModel>(() => {
    const raw = todos;

    const q = search.trim().toLowerCase();
    const searched = q.length ? raw.filter((t) => t.title.toLowerCase().includes(q)) : raw;

    const filtered =
      filter === "All" ? searched : filter === "Active" ? searched.filter((t) => !t.completed) : searched.filter((t) => t.completed);

    const visible = sortTodos(filtered, sort);
    return { raw, filtered, visible };
  }, [todos, filter, sort, search]);

  const persist = useCallback((nextTodos: Todo[]) => setValue({ todos: nextTodos }), [setValue]);

  const addTodo = useCallback(
    (payload: AddPayload): { ok: true } | { ok: false; reason: string } => {
      const title = clampTitle(payload.title);
      if (!title) return { ok: false, reason: "Title can’t be empty." };

      const next: Todo = {
        id: createId(),
        title,
        description: clampDesc(payload.description),
        createdAt: Date.now(),
        completed: false,
        priority: payload.priority,
        dueDate: normalizeYMD(payload.dueDate),
        dueTime: normalizeHM(payload.dueTime)
      };

      persist([next, ...todos]);
      return { ok: true };
    },
    [persist, todos]
  );

  const toggleTodo = useCallback(
    (id: string) => {
      const next = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
      persist(next);
    },
    [persist, todos]
  );

  const updateTodo = useCallback(
    (payload: UpdatePayload): { ok: true } | { ok: false; reason: string } => {
      const title = clampTitle(payload.title);
      if (!title) return { ok: false, reason: "Title can’t be empty." };

      const next = todos.map((t) =>
        t.id === payload.id
          ? {
              ...t,
              title,
              description: clampDesc(payload.description),
              priority: payload.priority,
              dueDate: normalizeYMD(payload.dueDate),
              dueTime: normalizeHM(payload.dueTime)
            }
          : t
      );

      persist(next);
      return { ok: true };
    },
    [persist, todos]
  );

  const deleteTodo = useCallback((id: string) => persist(todos.filter((t) => t.id !== id)), [persist, todos]);

  const clearCompleted = useCallback(() => persist(todos.filter((t) => !t.completed)), [persist, todos]);

  const deleteAll = useCallback(() => persist([]), [persist]);

  const bulkComplete = useCallback(
    (completed: boolean) => {
      if (!todos.length) return;
      persist(todos.map((t) => ({ ...t, completed })));
    },
    [persist, todos]
  );

  return {
    isHydrated,
    todos: view.visible,
    view,
    stats,
    filter,
    sort,
    search,
    setFilter,
    setSort,
    setSearch,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    clearCompleted,
    deleteAll,
    bulkComplete
  };
}
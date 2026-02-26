"use client";

import { motion } from "framer-motion";
import AppLayout from "@/components/Layout";
import TodoInput from "@/components/TodoInput";
import FilterBar from "@/components/FilterBar";
import SearchBar from "@/components/SearchBar";
import SortDropdown from "@/components/SortDropdown";
import TodoList from "@/components/TodoList";
import { useTodos } from "@/hooks/useTodos";

export default function Page() {
  const {
    isHydrated,
    todos,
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
  } = useTodos();

  return (
    <AppLayout>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="mx-auto w-full max-w-3xl"
      >
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">
              To-Do <span className="ml-2 text-sm font-medium text-muted/80">Premium</span>
            </h1>
            <p className="mt-1 text-sm text-muted/80">
              {isHydrated ? (
                <>
                  <span className="text-text">{stats.active}</span> active{" "}
                  <span className="mx-1 text-muted/40">•</span>
                  <span className="text-text">{stats.completed}</span> completed
                </>
              ) : (
                "Loading…"
              )}
            </p>
          </div>

          <div className="hidden md:block">
            <SortDropdown value={sort} onChange={setSort} />
          </div>
        </div>

        <div className="space-y-4">
          <TodoInput onAdd={addTodo} disabled={!isHydrated} />

          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="md:col-span-7">
              <FilterBar value={filter} onChange={setFilter} activeCount={stats.active} disabled={!isHydrated} />
            </div>
            <div className="md:col-span-5">
              <SearchBar value={search} onChange={setSearch} disabled={!isHydrated} />
            </div>
          </div>

          <div className="md:hidden">
            <SortDropdown value={sort} onChange={setSort} />
          </div>

          <TodoList
            isHydrated={isHydrated}
            todos={todos}
            view={view}
            filter={filter}
            sort={sort}
            search={search}
            stats={stats}
            onToggle={toggleTodo}
            onUpdate={updateTodo}
            onDelete={deleteTodo}
            onClearCompleted={clearCompleted}
            onDeleteAll={deleteAll}
            onBulkComplete={bulkComplete}
          />
        </div>
      </motion.div>
    </AppLayout>
  );
}
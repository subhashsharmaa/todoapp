"use client";

import { useEffect, useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export type ThemeMode = "dark" | "light";

const THEME_KEY = "todo-premium:theme";

export function useTheme() {
  const { value, setValue, isHydrated } = useLocalStorage<ThemeMode>(THEME_KEY, "dark");

  const mode = useMemo<ThemeMode>(() => (value ?? "dark"), [value]);

  useEffect(() => {
    if (!isHydrated) return;
    const root = document.documentElement;
    root.setAttribute("data-theme", mode);
  }, [mode, isHydrated]);

  function toggle() {
    setValue(mode === "dark" ? "light" : "dark");
  }

  return { mode, toggle, isHydrated };
}
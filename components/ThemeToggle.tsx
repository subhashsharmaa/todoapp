"use client";

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export default function ThemeToggle() {
  const { mode, toggle, isHydrated } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={toggle}
      disabled={!isHydrated}
      whileHover={isHydrated ? { y: -1 } : {}}
      whileTap={isHydrated ? { scale: 0.98 } : {}}
      className={[
        "inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm font-medium transition",
        "border-border bg-panel2/70 hover:bg-panel2",
        "text-text",
        !isHydrated ? "cursor-not-allowed opacity-60" : ""
      ].join(" ")}
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      <motion.span
        key={mode}
        initial={{ rotate: -20, opacity: 0, y: 2 }}
        animate={{ rotate: 0, opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="flex items-center"
      >
        {mode === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </motion.span>
      <span className="hidden sm:inline">{mode === "dark" ? "Dark" : "Light"}</span>
    </motion.button>
  );
}
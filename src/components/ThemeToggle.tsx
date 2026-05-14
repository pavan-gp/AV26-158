"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="p-2.5 rounded-xl border border-border bg-foreground/[0.03] hover:bg-foreground/[0.08] transition-all relative group overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-[#4FC3F7]/10 to-[#00E676]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-foreground/60 group-hover:text-[#FFB800] relative z-10" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-foreground/60 group-hover:text-[#4FC3F7] relative z-10" />
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}

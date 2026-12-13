"use client";

import { useEffect } from "react";
import { ThemeMode, useUiStore } from "@/store/themeStore";

export function ThemeProvider({
  defaultTheme = "dark",
  children,
}: {
  defaultTheme?: "dark" | "light" | "system";
  children: React.ReactNode;
}) {
  const { theme, setTheme } = useUiStore();

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme") as ThemeMode | null;
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
      return;
    }

    if (defaultTheme === "system") {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      setTheme(prefersDark ? "dark" : "light");
    } else {
      setTheme(defaultTheme);
    }
  }, [defaultTheme, setTheme]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  return <>{children}</>;
}

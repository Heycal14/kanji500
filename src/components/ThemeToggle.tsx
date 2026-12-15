"use client";
import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { useStored } from "@/lib/useStored";

export default function ThemeToggle() {
  const [theme, setTheme] = useStored<"light" | "dark" | null>("theme", null);

  useEffect(() => {
    if (theme) document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggle = () => setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark");

  return (
    <button onClick={toggle} aria-label="Ganti tema" className="rounded-full p-2 hover:bg-slate-200 dark:hover:bg-slate-800">
      <Sun className="hidden size-5 dark:block" />
      <Moon className="size-5 dark:hidden" />
    </button>
  );
}

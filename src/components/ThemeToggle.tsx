import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useT } from "@/i18n";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const t = useT();

  useEffect(() => {
    // index.html applies the class pre-render; sync React state with it.
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    try {
      localStorage.setItem("theme", newTheme);
    } catch {
      /* private mode — ignore */
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--surface-strong)] text-[var(--text-primary)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--border-strong)]"
      aria-label={theme === "light" ? t("Switch to dark mode", "Skift til mørk tilstand") : t("Switch to light mode", "Skift til lys tilstand")}
    >
      {theme === "light" ? (
        <Moon size={17} className="opacity-80" aria-hidden="true" />
      ) : (
        <Sun size={17} className="opacity-80" aria-hidden="true" />
      )}
    </button>
  );
}

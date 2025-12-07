import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Leer el tema al montar
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const initialTheme = savedTheme || (document.documentElement.classList.contains("dark") ? "dark" : "light");
    setTheme(initialTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    
    // Dispatch custom event para sincronización
    window.dispatchEvent(new CustomEvent('theme-change', { detail: { theme: newTheme } }));
  };

  // Evitar hydration mismatch
  if (!mounted) {
    return (
      <div className="ml-2 p-2 w-9 h-9" aria-label="Loading theme toggle" />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="ml-2 p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 group"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="size-5 group-hover:rotate-90 group-hover:scale-110 transition-transform duration-300" strokeWidth={2.5} />
      ) : (
        <Moon className="size-5 group-hover:-rotate-12 group-hover:scale-110 transition-transform duration-300" strokeWidth={2.5} />
      )}
    </button>
  );
}

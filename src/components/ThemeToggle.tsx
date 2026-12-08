import { Moon, Sun } from "lucide-react";
import { useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const label = dark ? "Switch to light theme" : "Switch to dark theme";

  function toggleTheme() {
    const nextDark = !dark;
    document.documentElement.classList.toggle("dark", nextDark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", nextDark ? "#141729" : "#fcfcff");
    setDark(nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // The selected theme still applies to the current page.
    }
  }

  return (
    <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label={label} title={label}>
      {dark ? <Sun size={19} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
}

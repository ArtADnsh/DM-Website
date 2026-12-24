import { SunIcon, MoonIcon } from "../icons";
import { useEffect, useState } from "react";
import styles from "./ThemeToggle.module.css";

const THEME_STORAGE_KEY = "dm-theme";

type Theme = "light" | "dark";

function getInitialTheme(): Theme {
  let savedTheme: string | null | undefined;
  try { savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY); } catch { /* Storage may be blocked. */ }

  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);
  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content", theme === "dark" ? "#181a20" : "#f1f1f4",
    );
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = isDark ? "light" : "dark";
    setTheme(nextTheme);
    // Saved only on an explicit choice, so first-time visitors keep following their system theme.
    try { window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme); } catch { /* Theme still works without persistence. */ }
  };

  return (
    <button
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <span className={styles.iconWrap} aria-hidden="true">
        <SunIcon
          className={`${styles.icon} ${isDark ? styles.iconHidden : styles.iconVisible}`}
        />

        <MoonIcon
          className={`${styles.icon} ${isDark ? styles.iconVisible : styles.iconHidden}`}
        />
      </span>
    </button>
  );
}

export default ThemeToggle;

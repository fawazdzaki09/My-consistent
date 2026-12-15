import { useEffect, useState } from "react";
import sunIcon from "../assets/3d-icons/sun.svg";
import moonIcon from "../assets/3d-icons/moon.svg";

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem("consistent-theme");
    if (savedTheme === "dark" || savedTheme === "light") return savedTheme;
  } catch {
    // Theme storage is optional.
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    try {
      window.localStorage.setItem("consistent-theme", theme);
    } catch {
      // The selected theme still works for the current session.
    }
  }, [theme]);

  const isDark = theme === "dark";

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
      title={isDark ? "Mode terang" : "Mode gelap"}
      onClick={toggleTheme}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        <img src={isDark ? sunIcon : moonIcon} alt="" />
      </span>
      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-thumb" />
      </span>
    </button>
  );
}

export default ThemeToggle;

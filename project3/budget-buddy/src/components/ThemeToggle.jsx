import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
export default function ThemeToggle() {
    const { theme, setTheme } = useContext(ThemeContext);
    return (
        <button
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="theme-toggle"
        >
            {theme === "light" ? "night" : "day"}
        </button>
    );
}

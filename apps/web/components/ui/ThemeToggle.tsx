"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type ThemeToggleProps = {
    className?: string;
    showLabel?: boolean;
};

export default function ThemeToggle({ className = "", showLabel = false }: ThemeToggleProps) {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        const storedTheme = root.dataset.theme;

        if (storedTheme === "dark") {
            setIsDark(true);
            return;
        }

        if (storedTheme === "light") {
            setIsDark(false);
            return;
        }

        const media = window.matchMedia("(prefers-color-scheme: dark)");
        setIsDark(media.matches);

        const handleChange = (event: MediaQueryListEvent) => {
            if (!root.dataset.theme) {
                setIsDark(event.matches);
            }
        };

        media.addEventListener("change", handleChange);
        return () => media.removeEventListener("change", handleChange);
    }, []);

    const handleToggle = () => {
        const root = document.documentElement;
        const nextIsDark = !isDark;

        root.dataset.theme = nextIsDark ? "dark" : "light";
        setIsDark(nextIsDark);
    };

    return (
        <button
            type="button"
            onClick={handleToggle}
            aria-label="Basculer le thème"
            aria-pressed={isDark}
            className={`accent-stone inline-flex items-center gap-2 rounded-lg border border-accent-200 bg-white px-3 py-2 text-sm font-semibold text-accent-700 transition hover:bg-accent-50 ${className}`}
        >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
            {showLabel && <span>{isDark ? "Mode clair" : "Mode sombre"}</span>}
        </button>
    );
}

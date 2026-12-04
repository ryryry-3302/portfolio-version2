"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
	const [mounted, setMounted] = useState(false);
	const [isDark, setIsDark] = useState(false);

	useEffect(() => {
		setMounted(true);
		setIsDark(document.documentElement.classList.contains("dark"));
	}, []);

	const toggleTheme = () => {
		const nextIsDark = !isDark;
		setIsDark(nextIsDark);
		if (nextIsDark) {
			document.documentElement.classList.add("dark");
			try {
				localStorage.setItem("theme", "dark");
			} catch {
				// Ignore storage errors in restricted environments.
			}
		} else {
			document.documentElement.classList.remove("dark");
			try {
				localStorage.setItem("theme", "light");
			} catch {
				// Ignore storage errors in restricted environments.
			}
		}
	};

	return (
		<button
			type="button"
			onClick={toggleTheme}
			aria-label="Toggle color theme"
			title={mounted ? (isDark ? "Switch to light mode" : "Switch to dark mode") : "Toggle color theme"}
			className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
		>
			{mounted ? (
				isDark ? (
					<Sun className="h-4 w-4" />
				) : (
					<Moon className="h-4 w-4" />
				)
			) : (
				<span className="h-4 w-4" />
			)}
		</button>
	);
}

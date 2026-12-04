"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

const navItems = [
	{ name: "About", href: "/#about" },
	{ name: "Experience", href: "/#experience" },
	{ name: "Projects", href: "/projects" },
	{ name: "Skills", href: "/#skills" },
	{ name: "Contact", href: "/contact" },
];

export const Navigation: React.FC = () => {
	const [activeSection, setActiveSection] = useState("");
	const [isScrolled, setIsScrolled] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);
	const pathname = usePathname() ?? "/";
	const router = useRouter();

	useEffect(() => {
		const onScroll = () => {
			setIsScrolled(window.scrollY > 12);

			if (pathname !== "/") return;
			const sections = ["about", "experience", "projects", "skills"];
			const scrollPosition = window.scrollY + 140;

			let current = "";
			for (const section of sections) {
				const element = document.getElementById(section);
				if (element) {
					const { offsetTop, offsetHeight } = element;
					if (
						scrollPosition >= offsetTop &&
						scrollPosition < offsetTop + offsetHeight
					) {
						current = section;
						break;
					}
				}
			}
			setActiveSection(current);
		};

		window.addEventListener("scroll", onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener("scroll", onScroll);
	}, [pathname]);

	useEffect(() => {
		setMobileOpen(false);
	}, [pathname]);

	useEffect(() => {
		if (pathname !== "/") return;
		const hash = window.location.hash;
		if (!hash) return;
		const timer = setTimeout(() => {
			const element = document.querySelector(hash);
			if (element) {
				element.scrollIntoView({ behavior: "smooth", block: "start" });
			}
		}, 100);
		return () => clearTimeout(timer);
	}, [pathname]);

	const handleNavClick = (
		e: React.MouseEvent<HTMLAnchorElement>,
		href: string,
	) => {
		if (href.startsWith("/#")) {
			e.preventDefault();
			const id = href.replace("/#", "");
			setMobileOpen(false);

			if (pathname === "/") {
				const element = document.getElementById(id);
				if (element) {
					element.scrollIntoView({ behavior: "smooth", block: "start" });
				}
			} else {
				router.push(`/#${id}`);
			}
		} else {
			setMobileOpen(false);
		}
	};

	return (
		<header className="fixed inset-x-0 top-0 z-50">
			<div
				className={`border-b transition-colors duration-200 ${
					isScrolled
						? "border-zinc-200/80 bg-white/90 shadow-[0_1px_3px_rgba(0,0,0,0.04)] backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#09090B]/90"
						: "border-zinc-200/50 bg-[#FAFAFA]/80 backdrop-blur-md dark:border-zinc-800/50 dark:bg-[#09090B]/80"
				}`}
			>
				<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
					<Link
						href="/"
						className="flex items-center gap-3 text-sm font-semibold tracking-tight text-zinc-900 transition-colors hover:text-blue-600 dark:text-zinc-100 dark:hover:text-sky-400"
					>
						<span>Ryan Leong</span>
						<span className="hidden rounded-md border border-zinc-200 bg-zinc-100/80 px-2 py-0.5 font-mono text-[11px] font-normal text-zinc-500 sm:inline-block dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
							Robotics &amp; Embodied AI
						</span>
					</Link>

					<nav
						aria-label="Primary"
						className="hidden items-center gap-1 md:flex"
					>
						{navItems.map((item) => {
							const isHashActive =
								pathname === "/" &&
								item.href.startsWith("/#") &&
								activeSection === item.href.replace("/#", "");
							const isRouteActive =
								!item.href.startsWith("/#") &&
								(pathname === item.href ||
									pathname.startsWith(`${item.href}/`));
							const isActive = isHashActive || isRouteActive;

							return (
								<Link
									key={item.href}
									href={item.href}
									onClick={(e) => handleNavClick(e, item.href)}
									className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
										isActive
											? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800/80 dark:text-zinc-50"
											: "text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-100"
									}`}
								>
									{item.name}
								</Link>
							);
						})}
					</nav>

					<div className="flex items-center gap-2.5">
						<ThemeToggle />
						<Link
							href="/ryan_leong_robotics_resume_us.pdf"
							target="_blank"
							rel="noopener noreferrer"
							className="hidden items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 sm:inline-flex dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
						>
							Resume
							<ArrowUpRight className="h-3.5 w-3.5" />
						</Link>

						<button
							type="button"
							onClick={() => setMobileOpen((prev) => !prev)}
							aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
							aria-expanded={mobileOpen}
							className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 md:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
						>
							{mobileOpen ? (
								<X className="h-4 w-4" />
							) : (
								<Menu className="h-4 w-4" />
							)}
						</button>
					</div>
				</div>
			</div>

			{mobileOpen ? (
				<div className="border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-md md:hidden dark:border-zinc-800 dark:bg-[#09090B]/95">
					<nav className="flex flex-col gap-1">
						{navItems.map((item) => {
							const isRouteActive =
								!item.href.startsWith("/#") &&
								(pathname === item.href ||
									pathname.startsWith(`${item.href}/`));
							return (
								<Link
									key={item.href}
									href={item.href}
									onClick={(e) => handleNavClick(e, item.href)}
									className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
										isRouteActive
											? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
											: "text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-100"
									}`}
								>
									{item.name}
								</Link>
							);
						})}
						<Link
							href="/ryan_leong_robotics_resume_us.pdf"
							target="_blank"
							rel="noopener noreferrer"
							className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
						>
							Resume
							<ArrowUpRight className="h-4 w-4" />
						</Link>
					</nav>
				</div>
			) : null}
		</header>
	);
};

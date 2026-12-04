"use client";

import { motion } from "framer-motion";
import {
	ArrowUpRight,
	Check,
	Copy,
	FileText,
	Github,
	Linkedin,
	Mail,
	ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Card } from "../components/card";
import { Footer } from "../components/footer";
import { Navigation } from "../components/nav";

const EMAIL = "ryan.leong@u.nus.edu";

const socials = [
	{
		icon: <Linkedin className="h-5 w-5" />,
		href: "https://www.linkedin.com/in/ryanjasperkoleong/",
		label: "LinkedIn",
		handle: "@ryanjasperkoleong",
		description: "Experience, updates, and direct messaging.",
	},
	{
		icon: <Mail className="h-5 w-5" />,
		href: `mailto:${EMAIL}`,
		label: "Email",
		handle: EMAIL,
		description: "Best channel for roles, research, and collaboration.",
	},
	{
		icon: <Github className="h-5 w-5" />,
		href: "https://github.com/ryryry-3302",
		label: "GitHub",
		handle: "ryryry-3302",
		description: "Open-source repositories, robotics, and firmware code.",
	},
	{
		icon: <FileText className="h-5 w-5" />,
		href: "/ryan_leong_robotics_resume_us.pdf",
		label: "Resume",
		handle: "Download PDF",
		description: "Latest Robotics & Embodied AI CV (US format).",
	},
];

export function ContactClient() {
	const [copied, setCopied] = useState(false);

	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			// Fallback ignored if clipboard permissions are blocked.
		}
	};

	return (
		<div className="flex min-h-screen flex-col">
			<Navigation />

			<main className="mx-auto w-full max-w-5xl flex-1 px-6 pb-24 pt-28 md:pt-36">
				<motion.div
					initial={false}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.35 }}
					className="border-b border-zinc-200/80 pb-8 dark:border-zinc-800/80"
				>
					<p className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-sky-400">
						Contact · San Francisco Bay Area · US (H-1B1) · Singapore
					</p>
					<h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-50">
						Get in Touch
					</h1>
					<p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 md:text-base dark:text-zinc-400">
						Open to Robotics Software Engineer, Robotics Engineer, and Embodied
						AI / Robot Learning Research Engineer opportunities in the San
						Francisco Bay Area, across the United States (H-1B1 eligible), and
						Singapore.
					</p>

					<div className="mt-6 flex flex-wrap items-center gap-3">
						<Link
							href={`mailto:${EMAIL}`}
							className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
						>
							<Mail className="h-4 w-4" />
							Email {EMAIL}
						</Link>
						<button
							type="button"
							onClick={handleCopyEmail}
							className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
						>
							{copied ? (
								<>
									<Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
									Copied to clipboard
								</>
							) : (
								<>
									<Copy className="h-4 w-4 text-zinc-500" />
									Copy email address
								</>
							)}
						</button>
					</div>
				</motion.div>

				<div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
					{socials.map((s) => (
						<motion.div
							key={s.label}
							initial={false}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.35 }}
							className="h-full"
						>
							<Card className="group h-full">
								<Link
									href={s.href}
									target={
										s.href.startsWith("http") || s.href.startsWith("/")
											? "_blank"
											: undefined
									}
									rel={
										s.href.startsWith("http")
											? "noopener noreferrer"
											: undefined
									}
									download={s.label === "Resume" ? true : undefined}
									className="flex h-full flex-col justify-between p-6"
								>
									<div>
										<div className="flex items-center justify-between">
											<span className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors group-hover:border-zinc-300 group-hover:text-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:group-hover:border-zinc-700 dark:group-hover:text-sky-400">
												{s.icon}
											</span>
											<ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-sky-400" />
										</div>

										<p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
											{s.label}
										</p>
										<p className="mt-1 break-all text-sm font-semibold text-zinc-900 transition-colors group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-sky-400">
											{s.handle}
										</p>
									</div>

									<p className="mt-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
										{s.description}
									</p>
								</Link>
							</Card>
						</motion.div>
					))}
				</div>

				<motion.div
					initial={false}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.35 }}
					className="mt-10 rounded-2xl border border-zinc-200/80 bg-zinc-100/70 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/60"
				>
					<div className="flex items-start gap-3">
						<ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
						<div>
							<p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
								US Work Authorization — Singapore Citizen (H-1B1 Eligible)
							</p>
							<p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
								Eligible for the{" "}
								<span className="font-medium text-zinc-900 dark:text-zinc-100">
									H-1B1
								</span>{" "}
								visa under the US–Singapore Free Trade Agreement — a fast-track,
								quota-based alternative to the H-1B lottery, similar to TN and
								E-3 visas. Prior on-site robotics engineering in San Francisco,
								CA and exchange study at Stanford, CA.
							</p>
						</div>
					</div>
				</motion.div>
			</main>

			<Footer />
		</div>
	);
}

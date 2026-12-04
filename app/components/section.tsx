"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionProps {
	id: string;
	index?: string;
	eyebrow?: string;
	title?: string;
	subtitle?: string;
	children: ReactNode;
	className?: string;
}

export function Section({
	id,
	index,
	eyebrow,
	title,
	subtitle,
	children,
	className = "",
}: SectionProps) {
	return (
		<section id={id} className={`scroll-mt-20 px-6 py-16 md:py-24 ${className}`}>
			<div className="mx-auto max-w-6xl">
				{title ? (
					<motion.div
						initial={false}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, margin: "-60px" }}
						transition={{ duration: 0.35 }}
						className="mb-10 border-b border-zinc-200/80 pb-5 dark:border-zinc-800/80"
					>
						{(index || eyebrow) && (
							<p className="mb-2 font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-sky-400">
								{index ? `${index} — ` : ""}
								{eyebrow ?? title}
							</p>
						)}
						<div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
							<h2 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl dark:text-zinc-100">
								{title}
							</h2>
							{subtitle ? (
								<p className="max-w-xl text-sm text-zinc-500 dark:text-zinc-400">
									{subtitle}
								</p>
							) : null}
						</div>
					</motion.div>
				) : null}
				{children}
			</div>
		</section>
	);
}

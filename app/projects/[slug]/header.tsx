"use client";

import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import type React from "react";

type Props = {
	project: {
		url?: string;
		title: string;
		description: string;
		repository?: string;
		category?: string;
		date?: string;
		previewType?: string;
		previewSrc?: string;
		previewPoster?: string;
		previewAlt?: string;
	};
};

function formatDate(date?: string) {
	if (!date) return null;

	return Intl.DateTimeFormat("en-US", {
		month: "long",
		year: "numeric",
	}).format(new Date(date));
}

function CoverMedia({ project }: Props) {
	if (!project.previewSrc) return null;

	if (project.previewType === "video") {
		return (
			<video
				className="h-full w-full object-contain"
				controls
				autoPlay
				muted
				loop
				playsInline
				preload="metadata"
				poster={project.previewPoster}
				aria-label={project.previewAlt ?? project.title}
			>
				<source src={project.previewSrc} />
			</video>
		);
	}

	if (project.previewType === "embed") {
		return (
			<iframe
				className="h-full w-full"
				src={project.previewSrc}
				title={project.previewAlt ?? project.title}
				loading="lazy"
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
				allowFullScreen
			/>
		);
	}

	return (
		<img
			src={project.previewSrc}
			alt={project.previewAlt ?? project.title}
			className="h-full w-full object-contain"
		/>
	);
}

export const Header: React.FC<Props> = ({ project }) => {
	const date = formatDate(project.date);

	const links: { label: string; href: string; icon: React.ReactNode }[] = [];
	if (project.repository) {
		links.push({
			label: "View Source",
			href: `https://github.com/${project.repository}`,
			icon: <Github className="h-4 w-4" />,
		});
	}
	if (project.url) {
		links.push({
			label: "External Link",
			href: project.url,
			icon: <ExternalLink className="h-4 w-4" />,
		});
	}

	return (
		<header className="mx-auto max-w-4xl border-b border-zinc-200/80 px-6 pb-10 pt-28 md:pt-32 dark:border-zinc-800/80">
			<Link
				href="/projects"
				className="inline-flex items-center gap-2 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
			>
				<ArrowLeft className="h-3.5 w-3.5" />
				All Projects
			</Link>

			<div className="mt-6 flex flex-wrap items-center gap-3">
				{project.category ? (
					<span className="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
						{project.category}
					</span>
				) : null}
				{date ? (
					<span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
						{date}
					</span>
				) : null}
			</div>

			<h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl md:text-5xl dark:text-zinc-50">
				{project.title}
			</h1>

			<p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600 md:text-lg dark:text-zinc-400">
				{project.description}
			</p>

			{links.length > 0 ? (
				<div className="mt-6 flex flex-wrap gap-3">
					{links.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
						>
							{link.icon}
							{link.label}
						</Link>
					))}
				</div>
			) : null}

			{project.previewSrc ? (
				<div className="mt-8 aspect-video overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-950 shadow-sm dark:border-zinc-800/80">
					<CoverMedia project={project} />
				</div>
			) : null}
		</header>
	);
};

"use client";

import { ArrowUpRight, Github, Globe2 } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project } from "./data";

export type TimelineProject = Project & {
	category: string;
	previewType: string;
	previewSrc: string;
	previewPoster?: string;
	previewAlt: string;
	featured?: boolean;
};

type Props = {
	spotlightProject?: TimelineProject;
	featuredProjects: TimelineProject[];
	projects: TimelineProject[];
	featuredLabel?: string;
	fullTimelineLabel?: string;
};

const categoryStyles: Record<string, string> = {
	AI: "border-amber-300/70 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300",
	Automation:
		"border-violet-300/70 bg-violet-50 text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300",
	Embedded:
		"border-teal-300/70 bg-teal-50 text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300",
	Fintech:
		"border-sky-300/70 bg-sky-50 text-sky-800 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300",
	Hardware:
		"border-orange-300/70 bg-orange-50 text-orange-800 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300",
	Robotics:
		"border-emerald-300/70 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300",
	Web: "border-blue-300/70 bg-blue-50 text-blue-800 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300",
};

function formatDate(date?: string) {
	if (!date) {
		return { short: "Soon", year: "TBD" };
	}

	const value = new Date(date);
	return {
		short: Intl.DateTimeFormat("en-US", {
			month: "short",
			year: "numeric",
		}).format(value),
		year: Intl.DateTimeFormat("en-US", {
			year: "numeric",
		}).format(value),
	};
}

function getCategoryClasses(category: string) {
	return (
		categoryStyles[category] ??
		"border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
	);
}

function ProjectPreview({
	project,
	featured,
}: {
	project: TimelineProject;
	featured: boolean;
}) {
	const heightClass = featured
		? "min-h-[16rem] md:min-h-[21rem]"
		: "min-h-[14rem] md:min-h-[18rem]";

	if (project.previewType === "video") {
		return (
			<div
				className={`relative overflow-hidden bg-zinc-950 ${heightClass}`}
			>
				<video
					className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
					autoPlay
					muted
					loop
					playsInline
					preload="metadata"
					poster={project.previewPoster}
					aria-label={project.previewAlt}
				>
					<source src={project.previewSrc} />
				</video>
			</div>
		);
	}

	if (project.previewType === "embed") {
		return (
			<div
				className={`relative overflow-hidden bg-zinc-950 ${heightClass}`}
			>
				<iframe
					className="pointer-events-none absolute inset-0 h-full w-full scale-[1.02]"
					src={project.previewSrc}
					title={project.previewAlt}
					loading="lazy"
					allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
					allowFullScreen
				/>
			</div>
		);
	}

	return (
		<div className={`relative overflow-hidden bg-zinc-950 ${heightClass}`}>
			<img
				src={project.previewSrc}
				alt={project.previewAlt}
				loading="lazy"
				className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
			/>
		</div>
	);
}

function ProjectEntry({
	project,
	index,
	featured = false,
}: {
	project: TimelineProject;
	index: number;
	featured?: boolean;
}) {
	const date = formatDate(project.date);
	const reverse = !featured && index % 2 === 1;

	return (
		<article className="group relative grid gap-4 lg:grid-cols-[7rem,1fr] lg:gap-8">
			<div className="hidden lg:flex lg:flex-col lg:items-end lg:pt-7">
				<span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
					{date.year}
				</span>
				<span className="mt-3 h-14 w-px bg-zinc-200 dark:bg-zinc-800" />
			</div>

			<div className="relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-zinc-300 group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] dark:border-zinc-800/80 dark:bg-[#111114] dark:shadow-none dark:group-hover:border-zinc-700">
				<Link
					href={`/projects/${project.slug}`}
					className="absolute inset-0 z-20 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] dark:focus-visible:ring-sky-400 dark:focus-visible:ring-offset-[#09090B]"
				>
					<span className="sr-only">View details for {project.title}</span>
				</Link>

				<div
					className={`relative z-10 grid ${
						featured
							? "xl:grid-cols-[1.15fr,0.85fr]"
							: "xl:grid-cols-[1.05fr,0.95fr]"
					}`}
				>
					<div
						className={`border-b border-zinc-200/80 xl:border-b-0 dark:border-zinc-800/80 ${
							reverse
								? "xl:order-2 xl:border-l"
								: "xl:border-r"
						}`}
					>
						<ProjectPreview project={project} featured={featured} />
					</div>

					<div
						className={`flex flex-col justify-between gap-6 p-6 md:p-8 ${
							reverse ? "xl:order-1" : ""
						}`}
					>
						<div>
							<div className="flex flex-wrap items-center gap-2.5">
								<span
									className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium ${getCategoryClasses(
										project.category,
									)}`}
								>
									{project.category}
								</span>
								<span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
									{date.short}
								</span>
								{project.featured ? (
									<span className="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
										Featured
									</span>
								) : null}
							</div>

							<h2
								className={`mt-4 font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-sky-400 ${
									featured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
								}`}
							>
								{project.title}
							</h2>

							<p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 md:text-[15px] dark:text-zinc-400">
								{project.description}
							</p>
						</div>

						<div className="flex flex-wrap items-center gap-4 border-t border-zinc-200/70 pt-4 text-xs font-medium text-zinc-500 dark:border-zinc-800/70 dark:text-zinc-400">
							{project.repository ? (
								<span className="inline-flex items-center gap-1.5">
									<Github className="h-3.5 w-3.5" />
									Code
								</span>
							) : null}
							{project.url ? (
								<span className="inline-flex items-center gap-1.5">
									<Globe2 className="h-3.5 w-3.5" />
									Live demo
								</span>
							) : null}
							<span className="ml-auto inline-flex items-center gap-1.5 text-zinc-900 group-hover:text-blue-600 dark:text-zinc-200 dark:group-hover:text-sky-400">
								Read case study
								<ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
							</span>
						</div>
					</div>
				</div>
			</div>
		</article>
	);
}

export function ProjectTimeline({
	spotlightProject,
	featuredProjects,
	projects,
	featuredLabel = "Featured Work",
	fullTimelineLabel = "Chronological Archive",
}: Props) {
	const [selectedCategory, setSelectedCategory] = useState<string>("All");

	const allProjects = useMemo(() => {
		const list: TimelineProject[] = [];
		if (spotlightProject) list.push(spotlightProject);
		list.push(...featuredProjects, ...projects);
		return list;
	}, [spotlightProject, featuredProjects, projects]);

	const categoryCounts = useMemo(() => {
		const counts = new Map<string, number>();
		for (const project of allProjects) {
			counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
		}
		const relevanceOrder = [
			"Robotics",
			"AI",
			"Embedded",
			"Hardware",
			"Automation",
			"Web",
			"Fintech",
		];
		return Array.from(counts.entries()).sort((a, b) => {
			const idxA = relevanceOrder.indexOf(a[0]);
			const idxB = relevanceOrder.indexOf(b[0]);
			const rankA = idxA === -1 ? Number.MAX_SAFE_INTEGER : idxA;
			const rankB = idxB === -1 ? Number.MAX_SAFE_INTEGER : idxB;
			if (rankA !== rankB) return rankA - rankB;
			return b[1] - a[1];
		});
	}, [allProjects]);

	const filteredProjects = useMemo(() => {
		if (selectedCategory === "All") return [];
		return allProjects
			.filter((project) => project.category === selectedCategory)
			.sort(
				(a, b) =>
					new Date(b.date ?? Number.NEGATIVE_INFINITY).getTime() -
					new Date(a.date ?? Number.NEGATIVE_INFINITY).getTime(),
			);
	}, [allProjects, selectedCategory]);

	return (
		<div className="space-y-12">
			{/* Interactive Category Filter */}
			<div className="flex flex-wrap items-center gap-2 border-b border-zinc-200/80 pb-6 dark:border-zinc-800/80">
				<button
					type="button"
					onClick={() => setSelectedCategory("All")}
					className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
						selectedCategory === "All"
							? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
							: "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
					}`}
				>
					All ({allProjects.length})
				</button>
				{categoryCounts.map(([category, count]) => (
					<button
						key={category}
						type="button"
						onClick={() => setSelectedCategory(category)}
						className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
							selectedCategory === category
								? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
								: "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
						}`}
					>
						{category} ({count})
					</button>
				))}
			</div>

			{selectedCategory !== "All" ? (
				<section className="space-y-8">
					<div className="flex items-center gap-4">
						<p className="shrink-0 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
							{selectedCategory} · {filteredProjects.length}{" "}
							{filteredProjects.length === 1 ? "project" : "projects"}
						</p>
						<span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
					</div>
					<div className="space-y-8">
						{filteredProjects.map((project, index) => (
							<ProjectEntry
								key={project.slug}
								project={project}
								index={index}
							/>
						))}
					</div>
				</section>
			) : (
				<>
					{spotlightProject ? (
						<section className="space-y-6">
							<div className="flex items-center gap-4">
								<p className="shrink-0 font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-sky-400">
									Spotlight
								</p>
								<span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
							</div>
							<ProjectEntry
								project={spotlightProject}
								index={0}
								featured
							/>
						</section>
					) : null}

					{featuredProjects.length > 0 ? (
						<section className="space-y-8">
							<div className="flex items-center gap-4">
								<p className="shrink-0 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
									{featuredLabel}
								</p>
								<span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
							</div>
							<div className="space-y-8">
								{featuredProjects.map((project, index) => (
									<ProjectEntry
										key={project.slug}
										project={project}
										index={index}
										featured
									/>
								))}
							</div>
						</section>
					) : null}

					{projects.length > 0 ? (
						<section className="space-y-8">
							<div className="flex items-center gap-4">
								<p className="shrink-0 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
									{fullTimelineLabel}
								</p>
								<span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
							</div>
							<div className="space-y-8">
								{projects.map((project, index) => (
									<ProjectEntry
										key={project.slug}
										project={project}
										index={index}
									/>
								))}
							</div>
						</section>
					) : null}
				</>
			)}
		</div>
	);
}

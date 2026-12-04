import type { Metadata } from "next";
import { Footer } from "../components/footer";
import { Navigation } from "../components/nav";
import {
	StructuredData,
	buildProjectsCollectionJsonLd,
} from "../components/structured-data";
import { SITE_URL } from "../lib/site";
import { getAllProjects, type Project } from "./data";
import { ProjectTimeline, type TimelineProject } from "./project-timeline";

export const revalidate = 60;

export const metadata: Metadata = {
	title: "Robotics, Embodied AI & Systems Projects",
	description:
		"Technical case studies by Ryan Leong across stereo visual-inertial ORB-SLAM3, 6-DoF electromagnetic tracking, ROS SLAM robotics, Keil RTX RTOS firmware, Verilog FPGA 1PPS synthesis, and applied AI.",
	alternates: {
		canonical: "/projects",
	},
	openGraph: {
		title: "Robotics, Embodied AI & Systems Projects | Ryan Leong",
		description:
			"Technical case studies across visual-inertial SLAM, custom 6-DoF electromagnetic tracking, ROS navigation, real-time RTOS firmware, and FPGA timing synthesis.",
		url: `${SITE_URL}/projects`,
		type: "website",
		images: [
			{
				url: "/og.png",
				width: 1200,
				height: 630,
				alt: "Ryan Leong — Robotics & Systems Projects",
			},
		],
	},
};

function hasTimelineFields(project: Project): project is TimelineProject {
	return (
		typeof (project as Partial<TimelineProject>).category === "string" &&
		typeof (project as Partial<TimelineProject>).previewType === "string" &&
		typeof (project as Partial<TimelineProject>).previewSrc === "string" &&
		typeof (project as Partial<TimelineProject>).previewAlt === "string"
	);
}

export default async function ProjectsPage() {
	const allProjects = await getAllProjects();
	const selectedSlug = "orb-slam3-stereo";
	const featuredOrder = [
		"emf-full-body-tracking",
		"remote-controlled-robot",
		"rtx-rtos-car",
		"fpga-synthesizer",
		"data-collection-server",
		"flair-ai",
		"medbox-ai",
		"watchdocks",
		"leasy",
		"rnz",
	];

	const published = allProjects
		.filter((project) => project.published)
		.filter(hasTimelineFields)
		.sort(
			(a, b) =>
				new Date(b.date ?? Number.NEGATIVE_INFINITY).getTime() -
				new Date(a.date ?? Number.NEGATIVE_INFINITY).getTime(),
		);

	const selectedProject = published.find(
		(project) => project.slug === selectedSlug,
	);
	const featuredProjects = featuredOrder
		.map((slug) => published.find((project) => project.slug === slug))
		.filter((project): project is TimelineProject => Boolean(project));
	const excludedSlugs = new Set([
		selectedSlug,
		...featuredProjects.map((project) => project.slug),
	]);
	const remainingProjects = published.filter(
		(project) => !excludedSlugs.has(project.slug),
	);

	return (
		<div className="min-h-screen">
			<StructuredData data={buildProjectsCollectionJsonLd(published)} />
			<Navigation />

			<main className="mx-auto max-w-6xl px-6 pb-24 pt-28 md:pt-32">
				<header className="mb-10 border-b border-zinc-200/80 pb-8 dark:border-zinc-800/80">
					<p className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-sky-400">
						Archive &amp; Case Studies
					</p>
					<h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-50">
						Robotics, Embodied AI &amp; Systems Projects
					</h1>
					<p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 md:text-base dark:text-zinc-400">
						Production and research engineering spanning stereo visual-inertial
						ORB-SLAM3, custom 6-DoF electromagnetic tracking hardware, ROS SLAM
						robotics, Keil RTX RTOS firmware, Verilog FPGA 1PPS synthesis, and
						applied AI systems.
					</p>
					<div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
						<span>{published.length} Published Projects</span>
						<span aria-hidden="true">·</span>
						<span>Robotics, Embodied AI, Embedded &amp; Hardware</span>
						<span aria-hidden="true">·</span>
						<span>2017 — 2025</span>
					</div>
				</header>

				<ProjectTimeline
					spotlightProject={selectedProject}
					featuredProjects={featuredProjects}
					projects={remainingProjects}
					featuredLabel="Featured Work"
					fullTimelineLabel="Chronological Archive"
				/>
			</main>

			<Footer />
		</div>
	);
}

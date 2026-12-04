import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/app/components/footer";
import { Mdx } from "@/app/components/mdx";
import { Navigation } from "@/app/components/nav";
import {
	StructuredData,
	buildProjectArticleJsonLd,
} from "@/app/components/structured-data";
import { SITE_URL } from "@/app/lib/site";
import { getAllProjects, getProject } from "../data";
import { Header } from "./header";
import "./mdx.css";

export const revalidate = 60;

type Params = {
	slug: string;
};

type Props = {
	params: Promise<Params>;
};

export async function generateStaticParams(): Promise<Params[]> {
	const allProjects = await getAllProjects();

	return allProjects
		.filter((p) => p.published)
		.map((p) => ({
			slug: p.slug,
		}));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const project = await getProject(slug);

	if (!project) {
		return {
			title: "Project Not Found",
		};
	}

	const rawImage =
		project.previewPoster ??
		(project.previewType === "image" ? project.previewSrc : undefined);
	const ogImage = rawImage
		? rawImage.startsWith("http")
			? rawImage
			: `${SITE_URL}${rawImage}`
		: `${SITE_URL}/og.png`;
	const pageUrl = `${SITE_URL}/projects/${project.slug}`;

	return {
		title: project.title,
		description: project.description,
		alternates: {
			canonical: `/projects/${project.slug}`,
		},
		openGraph: {
			title: project.title,
			description: project.description,
			url: pageUrl,
			type: "article",
			publishedTime: project.date
				? new Date(project.date).toISOString()
				: undefined,
			images: [
				{
					url: ogImage,
					alt: project.previewAlt ?? project.title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: project.title,
			description: project.description,
			images: [ogImage],
		},
	};
}

export default async function PostPage({ params }: Props) {
	const { slug } = await params;
	const project = await getProject(slug);

	if (!project) {
		notFound();
	}

	return (
		<div className="min-h-screen">
			<StructuredData data={buildProjectArticleJsonLd(project)} />
			<Navigation />
			<Header project={project} />

			<article className="mx-auto max-w-4xl px-6 pb-24 pt-10">
				<Mdx code={project.body.code} />
			</article>

			<Footer />
		</div>
	);
}

import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/lib/site";
import { getAllProjects } from "@/app/projects/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const allProjects = await getAllProjects();
	const published = allProjects.filter((project) => project.published);
	const siteLastModified = new Date("2026-12-04T00:00:00Z");

	const staticRoutes: MetadataRoute.Sitemap = [
		{
			url: SITE_URL,
			lastModified: siteLastModified,
			changeFrequency: "weekly",
			priority: 1.0,
		},
		{
			url: `${SITE_URL}/projects`,
			lastModified: siteLastModified,
			changeFrequency: "weekly",
			priority: 0.9,
		},
		{
			url: `${SITE_URL}/contact`,
			lastModified: siteLastModified,
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${SITE_URL}/llms.txt`,
			lastModified: siteLastModified,
			changeFrequency: "weekly",
			priority: 0.6,
		},
		{
			url: `${SITE_URL}/llms-full.txt`,
			lastModified: siteLastModified,
			changeFrequency: "weekly",
			priority: 0.5,
		},
	];

	const projectRoutes: MetadataRoute.Sitemap = published.map((project) => ({
		url: `${SITE_URL}/projects/${project.slug}`,
		lastModified: project.date ? new Date(project.date) : siteLastModified,
		changeFrequency: "monthly",
		priority: project.featured ? 0.85 : 0.7,
	}));

	return [...staticRoutes, ...projectRoutes];
}

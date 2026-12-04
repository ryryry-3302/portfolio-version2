import type { Project } from "@/app/projects/data";
import { PERSON_ID, SITE_CONFIG, SITE_URL, WEBSITE_ID } from "@/app/lib/site";

export function StructuredData({ data }: { data: Record<string, unknown> }) {
	const json = JSON.stringify(data).replace(/</g, "\\u003c");
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: json }}
		/>
	);
}

export function buildHomeJsonLd() {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebSite",
				"@id": WEBSITE_ID,
				url: SITE_URL,
				name: `${SITE_CONFIG.name} — Robotics & Embodied AI Portfolio`,
				description: SITE_CONFIG.description,
				inLanguage: "en-US",
				publisher: { "@id": PERSON_ID },
			},
			{
				"@type": "ProfilePage",
				"@id": `${SITE_URL}/#profilepage`,
				url: SITE_URL,
				name: `${SITE_CONFIG.name} (${SITE_CONFIG.fullName}) — ${SITE_CONFIG.jobTitle}`,
				isPartOf: { "@id": WEBSITE_ID },
				mainEntity: { "@id": PERSON_ID },
				dateCreated: "2024-05-01T00:00:00Z",
				dateModified: "2026-12-04T00:00:00Z",
			},
			{
				"@type": "Person",
				"@id": PERSON_ID,
				name: SITE_CONFIG.fullName,
				alternateName: [SITE_CONFIG.name, ...SITE_CONFIG.alternateNames],
				givenName: "Ryan Jasper",
				familyName: "Leong",
				jobTitle: SITE_CONFIG.jobTitle,
				description: SITE_CONFIG.description,
				url: SITE_URL,
				image: `${SITE_URL}/og.png`,
				email: `mailto:${SITE_CONFIG.email}`,
				sameAs: [
					SITE_CONFIG.socials.github,
					SITE_CONFIG.socials.linkedin,
					SITE_CONFIG.socials.huggingface,
				],
				nationality: {
					"@type": "Country",
					name: "Singapore",
				},
				homeLocation: [
					{
						"@type": "Place",
						name: "Singapore",
					},
					{
						"@type": "Place",
						name: "San Francisco Bay Area, CA, United States",
					},
				],
				workLocation: [
					{
						"@type": "Place",
						name: "San Francisco, CA, United States",
					},
					{
						"@type": "Place",
						name: "Singapore",
					},
				],
				worksFor: {
					"@type": "CollegeOrUniversity",
					name: "National University of Singapore",
					url: "https://www.nus.edu.sg/",
				},
				alumniOf: [
					{
						"@type": "CollegeOrUniversity",
						name: "National University of Singapore",
						url: "https://www.nus.edu.sg/",
					},
					{
						"@type": "CollegeOrUniversity",
						name: "Stanford University",
						url: "https://www.stanford.edu/",
					},
				],
				hasCredential: [
					{
						"@type": "EducationalOccupationalCredential",
						credentialCategory: "degree",
						name: "M.Sc. Computer Engineering (Machine Intelligence Applications)",
						recognizedBy: {
							"@type": "CollegeOrUniversity",
							name: "National University of Singapore",
						},
					},
					{
						"@type": "EducationalOccupationalCredential",
						credentialCategory: "degree",
						name: "B.Eng. (First Class Honours) in Computer Engineering, GPA 4.75/5.0",
						recognizedBy: {
							"@type": "CollegeOrUniversity",
							name: "National University of Singapore",
						},
					},
				],
				award: [...SITE_CONFIG.awards],
				knowsAbout: [...SITE_CONFIG.knowsAbout],
			},
			{
				"@type": "FAQPage",
				"@id": `${SITE_URL}/#faq`,
				mainEntity: SITE_CONFIG.hiringFaqs.map((item) => ({
					"@type": "Question",
					name: item.question,
					acceptedAnswer: {
						"@type": "Answer",
						text: item.answer,
					},
				})),
			},
		],
	};
}

export function buildProjectsCollectionJsonLd(projects: Project[]) {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "CollectionPage",
				"@id": `${SITE_URL}/projects#collection`,
				url: `${SITE_URL}/projects`,
				name: "Robotics, Embodied AI & Systems Engineering Projects | Ryan Leong",
				description:
					"Engineering case studies across stereo visual-inertial ORB-SLAM3, 6-DoF electromagnetic tracking, ROS SLAM robotics, real-time RTOS firmware, Verilog FPGA timing synthesis, and AI applications.",
				isPartOf: { "@id": WEBSITE_ID },
				author: { "@id": PERSON_ID },
				mainEntity: {
					"@type": "ItemList",
					numberOfItems: projects.length,
					itemListElement: projects.map((project, index) => ({
						"@type": "ListItem",
						position: index + 1,
						url: `${SITE_URL}/projects/${project.slug}`,
						name: project.title,
					})),
				},
			},
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: "Home",
						item: SITE_URL,
					},
					{
						"@type": "ListItem",
						position: 2,
						name: "Projects",
						item: `${SITE_URL}/projects`,
					},
				],
			},
		],
	};
}

export function buildProjectArticleJsonLd(project: Project) {
	const pageUrl = `${SITE_URL}/projects/${project.slug}`;
	const imageSrc =
		project.previewPoster ??
		(project.previewType === "image" ? project.previewSrc : undefined);
	const resolvedImage = imageSrc
		? imageSrc.startsWith("http")
			? imageSrc
			: `${SITE_URL}${imageSrc}`
		: `${SITE_URL}/og.png`;

	const article: Record<string, unknown> = {
		"@type": "TechArticle",
		"@id": `${pageUrl}#article`,
		headline: project.title,
		description: project.description,
		url: pageUrl,
		mainEntityOfPage: pageUrl,
		image: resolvedImage,
		author: { "@id": PERSON_ID },
		publisher: { "@id": PERSON_ID },
		inLanguage: "en-US",
	};

	if (project.date) {
		article.datePublished = new Date(project.date).toISOString();
	}
	if (project.category) {
		article.articleSection = project.category;
		article.about = project.category;
	}
	if (project.repository) {
		article.isBasedOn = {
			"@type": "SoftwareSourceCode",
			name: project.title,
			codeRepository: `https://github.com/${project.repository}`,
			author: { "@id": PERSON_ID },
		};
	}

	return {
		"@context": "https://schema.org",
		"@graph": [
			article,
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: "Home",
						item: SITE_URL,
					},
					{
						"@type": "ListItem",
						position: 2,
						name: "Projects",
						item: `${SITE_URL}/projects`,
					},
					{
						"@type": "ListItem",
						position: 3,
						name: project.title,
						item: pageUrl,
					},
				],
			},
		],
	};
}

export function buildContactJsonLd() {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "ContactPage",
				"@id": `${SITE_URL}/contact#page`,
				url: `${SITE_URL}/contact`,
				name: "Contact & Hiring — Ryan Leong",
				description:
					"Contact Leong Ko Ryan Jasper (Ryan Leong) for Robotics Software Engineer, Robotics Engineer, and Embodied AI / Robot Learning Research Engineer opportunities in the San Francisco Bay Area, US (H-1B1 eligible), and Singapore.",
				isPartOf: { "@id": WEBSITE_ID },
				mainEntity: { "@id": PERSON_ID },
			},
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: "Home",
						item: SITE_URL,
					},
					{
						"@type": "ListItem",
						position: 2,
						name: "Contact",
						item: `${SITE_URL}/contact`,
					},
				],
			},
		],
	};
}

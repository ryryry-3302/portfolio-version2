import type { Metadata } from "next";
import { StructuredData, buildContactJsonLd } from "../components/structured-data";
import { SITE_URL } from "../lib/site";
import { ContactClient } from "./contact-client";

export const metadata: Metadata = {
	title: "Contact & Hiring — San Francisco Bay Area & Singapore (H-1B1)",
	description:
		"Contact Leong Ko Ryan Jasper (Ryan Leong) for Robotics Software Engineer, Robotics Engineer, and Embodied AI / Robot Learning Research Engineer opportunities in the San Francisco Bay Area, US (H-1B1 eligible), and Singapore.",
	alternates: {
		canonical: "/contact",
	},
	openGraph: {
		title: "Contact & Hiring — Ryan Leong (Robotics & Embodied AI)",
		description:
			"Direct email, LinkedIn, GitHub, US Robotics Resume PDF, and H-1B1 work authorization details for Ryan Leong.",
		url: `${SITE_URL}/contact`,
		type: "website",
		images: [
			{
				url: "/og.png",
				width: 1200,
				height: 630,
				alt: "Contact Ryan Leong — Robotics Software Engineer",
			},
		],
	},
};

export default function ContactPage() {
	return (
		<>
			<StructuredData data={buildContactJsonLd()} />
			<ContactClient />
		</>
	);
}

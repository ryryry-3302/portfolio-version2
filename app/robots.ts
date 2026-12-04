import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/lib/site";

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{
				userAgent: "*",
				allow: "/",
			},
			{
				userAgent: [
					"Googlebot",
					"Bingbot",
					"GPTBot",
					"OAI-SearchBot",
					"ChatGPT-User",
					"ClaudeBot",
					"PerplexityBot",
					"Google-Extended",
					"Applebot-Extended",
				],
				allow: "/",
			},
		],
		sitemap: `${SITE_URL}/sitemap.xml`,
		host: SITE_URL,
	};
}

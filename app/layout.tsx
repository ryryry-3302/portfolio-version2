import "../global.css";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";
import { Analytics } from "./components/analytics";
import { SITE_CONFIG, SITE_URL } from "./lib/site";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default:
			"Ryan Leong | Robotics Software Engineer, Robotics Engineer & Embodied AI Researcher",
		template: "%s | Ryan Leong — Robotics & Embodied AI",
	},
	description: SITE_CONFIG.description,
	alternates: {
		canonical: "/",
	},
	openGraph: {
		title:
			"Ryan Leong | Robotics Software Engineer, Robotics Engineer & Embodied AI Researcher",
		description: SITE_CONFIG.description,
		url: SITE_URL,
		siteName: "Ryan Leong — Robotics & Embodied AI Portfolio",
		locale: "en_US",
		type: "website",
		images: [
			{
				url: "/og.png",
				width: 1200,
				height: 630,
				alt: "Ryan Leong — Robotics Software Engineer & Embodied AI Researcher",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title:
			"Ryan Leong | Robotics Software Engineer, Robotics Engineer & Embodied AI Researcher",
		description: SITE_CONFIG.description,
		images: ["/og.png"],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	keywords: [
		"Ryan Leong",
		"Leong Ko Ryan Jasper",
		"Robotics Software Engineer",
		"Robotics Engineer",
		"Embodied AI Research Engineer",
		"Robot Learning Engineer",
		"Robotic Manipulation Engineer",
		"Perception & SLAM Engineer",
		"Sim-to-Real Transfer",
		"PyTorch Reinforcement Learning",
		"Genesis World",
		"ROS 2",
		"DDS",
		"C++ Robotics",
		"Python Robotics",
		"ORB-SLAM3",
		"Visual-Inertial Odometry",
		"Sensor Fusion",
		"Kalibr",
		"Bimanual Manipulation",
		"Deformable Linear Objects",
		"DLO",
		"Tactile Sensing",
		"3D Scene Graphs",
		"UMI Gripper",
		"STM32 FreeRTOS",
		"Verilog FPGA",
		"San Francisco Robotics Engineer",
		"Bay Area Robotics Engineer",
		"Singapore Robotics Engineer",
		"H-1B1 Visa Eligible",
		"NUS Computer Engineering",
		"Stanford",
		"ZeroshotData",
		"DSO National Laboratories",
	],
	authors: [{ name: SITE_CONFIG.fullName, url: SITE_URL }],
	creator: SITE_CONFIG.fullName,
	icons: {
		shortcut: "/favicon.png",
	},
	other: {
		"geo.region": "US-CA;SG",
		"geo.placename": "San Francisco;Singapore",
	},
};

const inter = Inter({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	weight: ["400", "500"],
	variable: "--font-mono",
});

const themeInitScript = `
(() => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  } catch (_) {}
})();
`;

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={[inter.variable, jetbrainsMono.variable].join(" ")}
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
				<VercelAnalytics />
				<Analytics />
			</head>
			<body className="min-h-screen font-sans selection:bg-blue-600/15 selection:text-blue-700 dark:selection:bg-sky-400/20 dark:selection:text-sky-300">
				{children}
			</body>
		</html>
	);
}

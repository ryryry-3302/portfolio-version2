import { SITE_CONFIG, SITE_URL } from "@/app/lib/site";
import { getAllProjects } from "@/app/projects/data";

export const dynamic = "force-static";

function stripFrontmatterAndJsx(raw: string) {
	return raw
		.replace(/^---[\s\S]*?---\s*/m, "")
		.replace(/<MediaCarousel[\s\S]*?\/>/g, "")
		.replace(/<ResourceLinks[\s\S]*?\/>/g, "")
		.replace(/<div[\s\S]*?<\/div>/g, "")
		.replace(/<iframe[\s\S]*?<\/iframe>/g, "")
		.replace(/<video[\s\S]*?\/>/g, "")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}

export async function GET() {
	const allProjects = await getAllProjects();
	const published = allProjects
		.filter((project) => project.published)
		.sort(
			(a, b) =>
				new Date(b.date ?? Number.NEGATIVE_INFINITY).getTime() -
				new Date(a.date ?? Number.NEGATIVE_INFINITY).getTime(),
		);

	const sections = [
		`# ${SITE_CONFIG.fullName} (${SITE_CONFIG.name}) — Full Technical Portfolio & Dossier`,
		"",
		`> ${SITE_CONFIG.description}`,
		"",
		`- Portfolio URL: ${SITE_URL}`,
		`- Email: ${SITE_CONFIG.email}`,
		`- GitHub: ${SITE_CONFIG.socials.github}`,
		`- LinkedIn: ${SITE_CONFIG.socials.linkedin}`,
		`- SF Fold Dataset: ${SITE_CONFIG.socials.huggingface}`,
		`- Resume (US PDF): ${SITE_CONFIG.socials.resumeUs}`,
		`- Target Roles: ${SITE_CONFIG.targetRoles.join(", ")}`,
		`- Target Locations: ${SITE_CONFIG.locations.join(" · ")}`,
		"",
		"## Hiring & Technical FAQ",
		...SITE_CONFIG.hiringFaqs.flatMap((faq) => [
			`### ${faq.question}`,
			faq.answer,
			"",
		]),
		"## Detailed Engineering & Research Experience",
		"### Research Assistant — National University of Singapore (Aug 2026 — Present, Singapore)",
		"- Developing simulation and robot-learning pipelines in Genesis World for bimanual manipulation of deformable linear objects (DLO — cables and ropes), supervised by Prof Xingyu Liu and Yutong Li.",
		"- Building PyTorch RL training and evaluation loops over Genesis World scenes, with tactile sensing in the policy observation stack.",
		"- Working the full sim-to-real path: scene and asset setup, physics simulation, demonstration data generation, and policy training.",
		"",
		"### Robotics Software Engineer Intern — DSO National Laboratories (May 2026 — Oct 2026, Singapore)",
		"- Built an agentic robot task-planning harness inspired by SayPlan and LookPlanGraph, integrating local LLM tool use, DDS middleware, and hierarchical 3D scene graphs for spatial reasoning and closed-loop replanning.",
		"- Developed low-fidelity robot embodiment simulators and DDS adapters for external simulators, enabling hardware-independent testing, scenario replay, telemetry, and end-to-end autonomy validation.",
		"- Benchmarked 40+ compact language models for task success, tool-use reliability, inference latency, and resource usage, producing a reproducible evaluation pipeline for local and edge deployment.",
		"",
		"### Robotics Software Engineer — ZeroshotData (Jan 2025 — Dec 2025, San Francisco, CA)",
		"- Built robotics infrastructure on GCP using Terraform and Kubernetes, deploying 20+ containerized services with CI/CD and FastAPI-based device registration, telemetry, monitoring, and fleet operations.",
		"- Integrated visual-inertial ORB-SLAM3 into a UMI gripper using OAK-D stereo cameras, Kalibr camera–IMU calibration, Allan variance analysis, and synchronized sensor acquisition.",
		"- Built Python applications for the end-to-end processing pipeline behind the SF Fold dataset across 100+ hours of robot-folding demonstrations, including video preprocessing, automated data validation, ORB-SLAM3 execution, review-video generation, Rerun visualizations, and Mosaic-based dataset sharding.",
		"- Automated robot and sensor calibration using a Piper 6-DoF arm and prototyped infrared tracking with Arducam cameras, hardware frame synchronization, and Orange Pi compute.",
		"- Engineered an electromagnetic full-body tracking system with a 1.5 m range, centimetre-level positional accuracy, and 5° rotational accuracy using custom PCBs, STM32 firmware, Helmholtz coils, and Onshape CAD.",
		"",
		"### Research Engineering Intern — A*STAR National Metrology Centre (May 2024 — Aug 2024, Singapore)",
		"- Built a Python measurement platform using PyVISA, Pandas, and Dash on an Orange Pi, and designed a Verilog FPGA frequency synthesizer achieving 6.5–9.0 ns timing precision.",
		"",
		"### Software Engineering Intern — HolyWally (Apr 2023 — Jun 2023, Singapore)",
		"- Built Python and SQL tools backed by PostgreSQL for an operational dashboard used by approximately 100 employees.",
		"",
		"## Published Project Case Studies",
		...published.flatMap((project) => [
			`### ${project.title}`,
			`- URL: ${SITE_URL}/projects/${project.slug}`,
			`- Category: ${project.category ?? "Engineering"}${project.date ? ` | Date: ${project.date}` : ""}`,
			...(project.repository
				? [`- Repository: https://github.com/${project.repository}`]
				: []),
			...(project.url ? [`- External Link: ${project.url}`] : []),
			`- Summary: ${project.description}`,
			"",
			stripFrontmatterAndJsx(project.body.raw),
			"",
			"---",
			"",
		]),
	];

	return new Response(sections.join("\n"), {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=3600, s-maxage=3600",
		},
	});
}

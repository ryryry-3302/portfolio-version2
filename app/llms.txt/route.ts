import { SITE_CONFIG, SITE_URL } from "@/app/lib/site";
import { getAllProjects } from "@/app/projects/data";

export const dynamic = "force-static";

export async function GET() {
	const allProjects = await getAllProjects();
	const published = allProjects
		.filter((project) => project.published)
		.sort(
			(a, b) =>
				new Date(b.date ?? Number.NEGATIVE_INFINITY).getTime() -
				new Date(a.date ?? Number.NEGATIVE_INFINITY).getTime(),
		);

	const roboticsAndAi = published.filter((p) =>
		["Robotics", "AI", "Embedded", "Hardware"].includes(p.category ?? ""),
	);
	const softwareAndOther = published.filter(
		(p) => !["Robotics", "AI", "Embedded", "Hardware"].includes(p.category ?? ""),
	);

	const lines = [
		`# ${SITE_CONFIG.name} (${SITE_CONFIG.fullName}) — ${SITE_CONFIG.jobTitle}`,
		"",
		`> ${SITE_CONFIG.description}`,
		"",
		"## Target Roles & Geographic Eligibility",
		`- Target Roles: ${SITE_CONFIG.targetRoles.join(", ")}`,
		`- Target Locations: ${SITE_CONFIG.locations.join(" · ")}`,
		"- US Work Authorization: Singapore Citizen eligible for the US H-1B1 treaty visa (US–Singapore FTA — dedicated annual quota, no H-1B lottery, year-round availability).",
		"",
		"## Primary Pages & Resume",
		`- [Home & Executive Profile](${SITE_URL}/): Overview, Education, Experience, Skills, and Hiring/Visa FAQ.`,
		`- [All Projects & Case Studies](${SITE_URL}/projects): Complete engineering archive (${published.length} projects).`,
		`- [Contact & Hiring](${SITE_URL}/contact): Direct email (${SITE_CONFIG.email}), LinkedIn, GitHub, and resume download.`,
		`- [Robotics Resume PDF (US Format)](${SITE_CONFIG.socials.resumeUs})`,
		`- [Full Machine-Readable Technical Dossier](${SITE_URL}/llms-full.txt): Complete experience details, skills matrix, FAQ, and full case study writeups.`,
		"",
		"## Education & Research",
		"- **National University of Singapore (NUS)** — M.Sc. Computer Engineering, Machine Intelligence Applications (Aug 2026 — Jul 2027). Research Assistant supervised by Prof Xingyu Liu and Yutong Li on Genesis World simulation, PyTorch RL, tactile sensing, and sim-to-real transfer for bimanual manipulation of deformable linear objects (DLO).",
		"- **National University of Singapore (NUS)** — B.Eng. (First Class Honours), Computer Engineering (May 2023 — Jun 2026). GPA: 4.75/5.0, Dean's List (2/2), Engineering Scholars Programme, BrainHack 2026 RoboVerse Finalist.",
		"- **Stanford University** — Visiting Student, Spring Quarter (Apr — Jun 2025), Stanford, CA.",
		"",
		"## Experience Highlights",
		"- **Research Assistant, NUS** (Aug 2026 — Present): Genesis World bimanual DLO manipulation, PyTorch RL + tactile policy observations, sim-to-real transfer.",
		"- **Robotics Software Engineer Intern, DSO National Laboratories** (May 2026 — Oct 2026): SayPlan/LookPlanGraph-inspired agentic robot task planning with local LLM tool use, DDS middleware, hierarchical 3D scene graphs, embodiment simulators, and 40+ compact LLMs benchmarked.",
		"- **Robotics Software Engineer, ZeroshotData (San Francisco, CA)** (Jan 2025 — Dec 2025): Stereo visual-inertial ORB-SLAM3 on UMI grippers (OAK-D, Kalibr camera–IMU calibration, Allan variance); 100+ hr SF Fold dataset processing pipeline (Rerun, Mosaic sharding); 20+ GCP/Kubernetes/Terraform fleet services; Piper 6-DoF calibration; 1.5 m range 6-DoF EMF tracking system (1 cm / 5° accuracy) with custom PCBs & STM32 firmware.",
		"- **Research Engineering Intern, A*STAR National Metrology Centre** (May 2024 — Aug 2024): PyVISA/Pandas/Dash measurement server on Orange Pi and Verilog Tang Nano 20K FPGA 1PPS synthesizer (6.5–9.0 ns timing precision).",
		"- **Software Engineering Intern, HolyWally** (Apr 2023 — Jun 2023): Python/SQL/PostgreSQL operational tooling.",
		"",
		"## Core Technical Stack",
		`- ${SITE_CONFIG.knowsAbout.join(", ")}`,
		"",
		"## Robotics, Embodied AI, Embedded & Hardware Case Studies",
		...roboticsAndAi.map(
			(p) =>
				`- [${p.title}](${SITE_URL}/projects/${p.slug}) (${p.category}${p.date ? `, ${p.date}` : ""}): ${p.description}`,
		),
		"",
		"## Software, Web & Automation Projects",
		...softwareAndOther.map(
			(p) =>
				`- [${p.title}](${SITE_URL}/projects/${p.slug}) (${p.category}${p.date ? `, ${p.date}` : ""}): ${p.description}`,
		),
		"",
		"## External Profiles",
		`- [GitHub](${SITE_CONFIG.socials.github})`,
		`- [LinkedIn](${SITE_CONFIG.socials.linkedin})`,
		`- [SF Fold Dataset on Hugging Face](${SITE_CONFIG.socials.huggingface})`,
		"",
	];

	return new Response(lines.join("\n"), {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=3600, s-maxage=3600",
		},
	});
}

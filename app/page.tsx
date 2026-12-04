import { ArrowRight, Download, Mail, Trophy } from "lucide-react";
import Link from "next/link";
import { Card } from "./components/card";
import { ExperienceTimeline } from "./components/experience-timeline";
import { Footer } from "./components/footer";
import { Hero } from "./components/hero";
import { Navigation } from "./components/nav";
import { ProjectCarousel } from "./components/project-carousel";
import { Section } from "./components/section";
import { SkillsGrid } from "./components/skills-grid";
import { StructuredData, buildHomeJsonLd } from "./components/structured-data";
import { VisaInfo } from "./components/visa-info";
import { SITE_CONFIG } from "./lib/site";

const roleFocusTracks = [
	{
		track: "Research Engineer — Robot Learning",
		summary:
			"Genesis World physics simulation, PyTorch reinforcement learning, tactile policy observations, bimanual DLO manipulation, and closed-loop 3D scene-graph task planning.",
	},
	{
		track: "Robotics SWE — Autonomy & Data",
		summary:
			"Production C++ and Python, ROS 2 and DDS middleware, stereo visual-inertial ORB-SLAM3, Kalibr calibration, 100+ hour dataset pipelines (Rerun, Mosaic), and GKE/Terraform fleet operations.",
	},
	{
		track: "Robotics Engineer — Hardware & RTOS",
		summary:
			"Physical bring-up across UMI grippers, Piper 6-DoF arms, STM32 and Keil RTX RTOS, sub-10ns Verilog FPGA synthesis, CAN/MIPI CSI-2 interfaces, and custom KiCad PCBs.",
	},
];

export default function Home() {
	return (
		<div className="min-h-screen">
			<StructuredData data={buildHomeJsonLd()} />
			<Navigation />
			<main>
				<Hero />

				{/* About, Role Alignment & Education */}
				<Section
					id="about"
					index="01"
					eyebrow="About & Role Fit"
					title="Background & Education"
					subtitle="Bridging sim-to-real robot learning research, production C++/Python autonomy, and sensor-level hardware bring-up."
				>
					<div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
						<div className="lg:col-span-6">
							<Card className="h-full">
								<div className="flex h-full flex-col justify-between p-6 md:p-8">
									<div>
										<h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
											Background
										</h3>
										<p className="mt-4 text-sm leading-relaxed text-zinc-700 md:text-[15px] dark:text-zinc-300">
											I&apos;m a Robotics Software Engineer and M.Sc. Computer
											Engineering student at the National University of
											Singapore, specialising in Machine Intelligence
											Applications. My research sits in embodied AI and robot
											learning: I build Genesis World simulation and PyTorch RL
											training pipelines for bimanual manipulation of deformable
											linear objects (DLO), with tactile sensing in the loop.
										</p>
										<p className="mt-4 text-sm leading-relaxed text-zinc-700 md:text-[15px] dark:text-zinc-300">
											Previously, I built SayPlan/LookPlanGraph-inspired agentic
											robot task planning on hierarchical 3D scene graphs over
											DDS at DSO National Laboratories, and engineered
											visual-inertial ORB-SLAM3, UMI gripper calibration,
											100+ hour robot demonstration data pipelines, GCP/Kubernetes
											fleet infrastructure, and custom 6-DoF EMF tracking
											hardware at ZeroshotData in San Francisco.
										</p>
									</div>

									<div className="mt-6 space-y-3">
										<Link
											href="/projects/flair-ai"
											className="flex items-start gap-3 rounded-xl border border-amber-300/60 bg-amber-50/80 p-4 transition-colors hover:border-amber-400 dark:border-amber-500/30 dark:bg-amber-500/10 dark:hover:border-amber-500/50"
										>
											<Trophy className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
											<p className="text-xs leading-relaxed text-amber-950 md:text-sm dark:text-amber-200">
												<span className="font-semibold">
													1st Place, AI for Good Hackathon — San Francisco
													($1,500)
												</span>{" "}
												for Flair AI, serving ~400 students at 826 Valencia.{" "}
												<span className="font-medium">
													BrainHack 2026 RoboVerse Finalist.
												</span>
											</p>
										</Link>
									</div>
								</div>
							</Card>
						</div>

						<div className="lg:col-span-6">
							<Card className="h-full">
								<div className="p-6 md:p-8">
									<h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
										Education
									</h3>

									<div className="mt-5 space-y-6">
										<div>
											<div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
												<div>
													<p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
														National University of Singapore
													</p>
													<p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
														M.Sc. Computer Engineering — Machine Intelligence
														Applications
													</p>
												</div>
												<span className="inline-block shrink-0 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
													AUG 2026 — JUL 2027
												</span>
											</div>
											<div className="mt-2.5 space-y-1">
												<p className="text-xs font-medium text-blue-600 dark:text-sky-400">
													Research Assistant — Bimanual DLO Manipulation
												</p>
												<p className="text-xs text-zinc-500 dark:text-zinc-400">
													Genesis World simulation, tactile sensing, PyTorch RL,
													sim-to-real transfer
												</p>
											</div>
										</div>

										<div className="border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
											<div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
												<div>
													<p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
														National University of Singapore
													</p>
													<p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
														B.Eng (First Class Honours), Computer Engineering
													</p>
												</div>
												<span className="inline-block shrink-0 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
													MAY 2023 — JUN 2026
												</span>
											</div>
											<div className="mt-2.5 space-y-1">
												<p className="text-xs font-medium text-blue-600 dark:text-sky-400">
													GPA: 4.75/5.0
												</p>
												<p className="text-xs text-zinc-500 dark:text-zinc-400">
													Dean&apos;s List in all eligible semesters (2/2) ·
													Engineering Scholars Programme · BrainHack 2026
													RoboVerse Finalist
												</p>
											</div>
										</div>

										<div className="border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
											<div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
												<div>
													<p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
														Stanford University
													</p>
													<p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
														Visiting Student, Spring Quarter (Stanford, CA)
													</p>
												</div>
												<span className="inline-block shrink-0 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
													APR — JUN 2025
												</span>
											</div>
										</div>
									</div>
								</div>
							</Card>
						</div>
					</div>

					<div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
						{roleFocusTracks.map((item) => (
							<Card key={item.track}>
								<div className="p-6">
									<p className="font-mono text-xs font-medium text-blue-600 dark:text-sky-400">
										{item.track}
									</p>
									<p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
										{item.summary}
									</p>
								</div>
							</Card>
						))}
					</div>
				</Section>

				<VisaInfo />

				{/* Experience */}
				<Section
					id="experience"
					index="02"
					eyebrow="Experience"
					title="Engineering & Research"
					subtitle="End-to-end ownership across robot learning simulation, autonomy middleware, SLAM data pipelines, and embedded hardware."
				>
					<ExperienceTimeline />
				</Section>

				{/* Featured Projects */}
				<Section
					id="projects"
					index="03"
					eyebrow="Selected Work"
					title="Featured Robotics & Systems Projects"
					subtitle="Selected systems across visual-inertial SLAM, 6-DoF electromagnetic tracking, ROS navigation, real-time firmware, and FPGA timing."
				>
					<ProjectCarousel />

					<div className="mt-10 flex justify-center sm:justify-start">
						<Link
							href="/projects"
							className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-900 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
						>
							View All Projects (17)
							<ArrowRight className="h-4 w-4" />
						</Link>
					</div>
				</Section>

				{/* Skills */}
				<Section
					id="skills"
					index="04"
					eyebrow="Capabilities"
					title="Technical Stack"
					subtitle="Production languages, simulation engines, perception stacks, cloud fleet infrastructure, and embedded hardware."
				>
					<SkillsGrid />
				</Section>

				{/* Recruiter & Hiring Brief (GEO + Executive FAQ) */}
				<Section
					id="faq"
					index="05"
					eyebrow="Hiring Brief"
					title="Recruiter & Engineering Team FAQ"
					subtitle="Quick answers on target roles, US H-1B1 authorization, sim-to-real research, and production robotics systems."
				>
					<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
						{SITE_CONFIG.hiringFaqs.map((faq) => (
							<Card key={faq.question}>
								<div className="p-6">
									<h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
										{faq.question}
									</h3>
									<p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
										{faq.answer}
									</p>
								</div>
							</Card>
						))}
					</div>
				</Section>

				{/* Closing CTA */}
				<section className="px-6 pb-24 pt-6">
					<div className="mx-auto max-w-6xl">
						<Card>
							<div className="flex flex-col items-start justify-between gap-8 p-8 md:flex-row md:items-center md:p-10">
								<div className="max-w-2xl">
									<p className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-sky-400">
										Next Steps · SF Bay Area · US (H-1B1) · Singapore
									</p>
									<h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl dark:text-zinc-100">
										Ready to Collaborate?
									</h2>
									<p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base dark:text-zinc-400">
										Open to Robotics Software Engineer, Robotics Engineer, and
										Embodied AI / Robot Learning Research Engineer roles in the
										San Francisco Bay Area, the United States (H-1B1 eligible),
										and Singapore.
									</p>
								</div>

								<div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
									<Link
										href="/contact"
										className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
									>
										<Mail className="h-4 w-4" />
										Contact Me
									</Link>
									<Link
										href="/ryan_leong_robotics_resume_us.pdf"
										target="_blank"
										rel="noopener noreferrer"
										download
										className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
									>
										<Download className="h-4 w-4" />
										Download Resume
									</Link>
								</div>
							</div>
						</Card>
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
}

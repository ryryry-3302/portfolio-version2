"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Card } from "./card";

interface ExperiencePoint {
	text: string;
	linkLabel?: string;
	linkHref?: string;
	suffix?: string;
}

interface ExperienceItem {
	title: string;
	company: string;
	companyUrl?: string;
	location: string;
	period: string;
	tags: string[];
	points: (string | ExperiencePoint)[];
}

const experiences: ExperienceItem[] = [
	{
		title: "Research Assistant",
		company: "National University of Singapore",
		companyUrl: "https://www.nus.edu.sg/",
		location: "Singapore",
		period: "Aug 2026 — Present",
		tags: [
			"Genesis World",
			"PyTorch RL",
			"Tactile Sensing",
			"Bimanual DLO",
			"Sim-to-Real",
		],
		points: [
			"Developing simulation and robot-learning pipelines in Genesis World for bimanual manipulation of deformable linear objects (DLO — cables and ropes), supervised by Prof Xingyu Liu and Yutong Li",
			"Building PyTorch RL training and evaluation loops over Genesis World scenes, with tactile sensing in the policy observation stack",
			"Working the full sim-to-real path: scene and asset setup, physics simulation, demonstration data generation, and policy training",
		],
	},
	{
		title: "Robotics Software Engineer Intern",
		company: "DSO National Laboratories",
		companyUrl: "https://www.dso.org.sg/",
		location: "Singapore",
		period: "May 2026 — Oct 2026",
		tags: [
			"3D Scene Graphs",
			"DDS",
			"Local LLMs",
			"Task Planning",
			"Simulators",
		],
		points: [
			"Built an agentic robot task-planning harness inspired by SayPlan and LookPlanGraph, integrating local LLM tool use, DDS middleware, and hierarchical 3D scene graphs for spatial reasoning and closed-loop replanning",
			"Developed low-fidelity robot embodiment simulators and DDS adapters for external simulators, enabling hardware-independent testing, scenario replay, telemetry, and end-to-end autonomy validation",
			"Benchmarked 40+ compact language models for task success, tool-use reliability, inference latency, and resource usage, producing a reproducible evaluation pipeline for local and edge deployment",
		],
	},
	{
		title: "Robotics Software Engineer",
		company: "ZeroshotData — Early-Stage Robotics Startup",
		companyUrl: "https://www.linkedin.com/company/zeroshotdata/",
		location: "San Francisco, CA",
		period: "Jan 2025 — Dec 2025",
		tags: [
			"ORB-SLAM3",
			"Kalibr VIO",
			"C++ / Python",
			"GCP / K8s / Terraform",
			"STM32 / KiCad",
		],
		points: [
			"Built robotics infrastructure on GCP using Terraform and Kubernetes, deploying 20+ containerized services with CI/CD and FastAPI-based device registration, telemetry, monitoring, and fleet operations",
			"Integrated visual-inertial ORB-SLAM3 into a UMI gripper using OAK-D stereo cameras, Kalibr camera-IMU calibration, Allan variance analysis, and synchronized sensor acquisition",
			{
				text: "Built Python applications for the end-to-end processing pipeline behind the ",
				linkLabel: "SF Fold dataset",
				linkHref: "https://huggingface.co/datasets/zeroshotdata/sf_fold",
				suffix:
					" across 100+ hours of robot-folding demonstrations, including video preprocessing, automated data validation, ORB-SLAM3 execution, review-video generation, Rerun visualizations, and Mosaic-based dataset sharding",
			},
			"Automated robot and sensor calibration using a Piper 6-DoF arm and prototyped infrared tracking with Arducam cameras, hardware frame synchronization, and Orange Pi compute",
			"Engineered an electromagnetic full-body tracking system with a 1.5 m range, centimetre-level positional accuracy, and 5° rotational accuracy using custom PCBs, STM32 firmware, Helmholtz coils, and Onshape CAD",
		],
	},
	{
		title: "Research Engineering Intern",
		company: "A*STAR — National Metrology Centre",
		companyUrl: "https://asef.a-star.edu.sg/institutes/nmc",
		location: "Singapore",
		period: "May 2024 — Aug 2024",
		tags: ["Verilog FPGA", "Embedded Linux", "PyVISA", "Dash"],
		points: [
			"Built a Python measurement platform using PyVISA, Pandas, and Dash on an Orange Pi, and designed a Verilog FPGA frequency synthesizer achieving 6.5-9.0 ns timing precision",
		],
	},
	{
		title: "Software Engineering Intern",
		company: "HolyWally — Fintech Startup",
		companyUrl: "https://www.holywally.com/insta-wally",
		location: "Singapore",
		period: "Apr 2023 — Jun 2023",
		tags: ["Python", "PostgreSQL", "SQL"],
		points: [
			"Built Python and SQL tools backed by PostgreSQL for an operational dashboard used by approximately 100 employees",
		],
	},
];

export function ExperienceTimeline() {
	return (
		<div className="relative space-y-8 md:space-y-10">
			<div
				aria-hidden="true"
				className="absolute bottom-6 left-[12.25rem] top-3 hidden w-px bg-zinc-200 md:block dark:bg-zinc-800"
			/>

			{experiences.map((exp, index) => (
				<motion.div
					key={`${exp.company}-${exp.period}`}
					initial={false}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, margin: "-40px" }}
					transition={{ duration: 0.35, delay: index * 0.03 }}
					className="relative md:grid md:grid-cols-[12.25rem,1fr] md:gap-8"
				>
					<div className="mb-2.5 flex items-baseline justify-between gap-2 md:mb-0 md:block md:pr-6 md:pt-6 md:text-right">
						<p className="font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300">
							{exp.period}
						</p>
						<p className="font-mono text-[11px] text-zinc-500 md:mt-1 dark:text-zinc-400">
							{exp.location}
						</p>
					</div>

					<span
						aria-hidden="true"
						className="absolute left-[12.25rem] top-7 hidden h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-[#FAFAFA] bg-blue-600 md:block dark:border-[#09090B] dark:bg-sky-400"
					/>

					<Card>
						<div className="p-6 md:p-8">
							<div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
								<h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
									{exp.title}
								</h3>
								{exp.companyUrl ? (
									<a
										href={exp.companyUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-sky-400 dark:hover:text-sky-300"
									>
										{exp.company}
										<ArrowUpRight className="h-3.5 w-3.5" />
									</a>
								) : (
									<span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
										{exp.company}
									</span>
								)}
							</div>

							<div className="mt-3 flex flex-wrap gap-1.5">
								{exp.tags.map((tag) => (
									<span
										key={tag}
										className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
									>
										{tag}
									</span>
								))}
							</div>

							<ul className="mt-5 space-y-3">
								{exp.points.map((point, pointIndex) => (
									<li
										key={pointIndex}
										className="flex items-start gap-3 text-sm leading-relaxed text-zinc-600 md:text-[15px] dark:text-zinc-400"
									>
										<span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
										{typeof point === "string" ? (
											<span>{point}</span>
										) : (
											<span>
												{point.text}
												{point.linkHref && point.linkLabel ? (
													<a
														href={point.linkHref}
														target="_blank"
														rel="noopener noreferrer"
														className="font-medium text-blue-600 underline decoration-blue-600/35 underline-offset-4 hover:text-blue-700 dark:text-sky-400 dark:decoration-sky-400/35 dark:hover:text-sky-300"
													>
														{point.linkLabel}
													</a>
												) : null}
												{point.suffix}
											</span>
										)}
									</li>
								))}
							</ul>
						</div>
					</Card>
				</motion.div>
			))}
		</div>
	);
}

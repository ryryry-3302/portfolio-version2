"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Trophy } from "lucide-react";
import Link from "next/link";
import { Card } from "./card";

interface Project {
	slug: string;
	category: string;
	date: string;
	title: string;
	description: string;
	tags: string[];
	previewType: "image" | "video";
	previewSrc: string;
	previewPoster?: string;
	previewAlt: string;
	award?: string;
}

const projects: Project[] = [
	{
		slug: "orb-slam3-stereo",
		category: "Robotics / SLAM",
		date: "May 2025",
		title: "Stereo Visual-Inertial ORB-SLAM3",
		description:
			"Real-time 6-DOF visual-inertial SLAM integrated into a UMI gripper stack using OAK-D stereo cameras, Kalibr IMU calibration, and Rerun trajectory logging.",
		tags: ["C++", "ORB-SLAM3", "VIO", "Kalibr", "OAK-D"],
		previewType: "video",
		previewSrc: "/orb_slam_demo_video_pretty.mp4",
		previewAlt: "ORB SLAM3 stereo camera demo with live visual-inertial tracking.",
	},
	{
		slug: "emf-full-body-tracking",
		category: "Robotics / Embedded",
		date: "Jan 2025",
		title: "6-DoF Electromagnetic Pose Tracking",
		description:
			"1.5 m range 6-DoF electromagnetic tracking achieving 1 cm positional and 5° angular accuracy via Helmholtz coils, custom KiCad PCBs, STM32 firmware, and ML.",
		tags: ["STM32", "KiCad PCB", "Helmholtz Coils", "ML", "Onshape"],
		previewType: "video",
		previewSrc: "/emf_tracking_v2.mov",
		previewPoster: "/emfgraph1.png",
		previewAlt: "6-DoF electromagnetic tracking demo showing live pose estimation.",
	},
	{
		slug: "remote-controlled-robot",
		category: "Robotics / ROS",
		date: "Apr 2024",
		title: "ROS & RPLIDAR SLAM Search-and-Rescue Robot",
		description:
			"Autonomous and teleoperated search-and-rescue mobile robot built with ROS, C++, RPLIDAR 2D SLAM mapping in RViz, Arduino motor control, and onboard sensing.",
		tags: ["ROS", "C++", "RPLIDAR", "RViz", "Embedded Linux"],
		previewType: "image",
		previewSrc:
			"https://ryryry-3302.github.io/My-Portfolio/images/photo_6141190599601142092_y.jpg",
		previewAlt: "Remote controlled robot platform used for SLAM experiments.",
	},
	{
		slug: "rtx-rtos-car",
		category: "Embedded / RTOS",
		date: "Nov 2024",
		title: "Real-Time RTOS Mobile Robot Platform",
		description:
			"Deterministic multi-threaded mobile robot running Keil RTX RTOS on ARM Cortex-M (FRDM-KL25Z) paired with ESP32 Bluetooth telemetry and UART ISRs.",
		tags: ["Keil RTX RTOS", "ARM Cortex-M", "ESP32", "C", "UART ISR"],
		previewType: "video",
		previewSrc: "/cg2271.mp4",
		previewPoster: "/rtos-car.jpg",
		previewAlt: "Real-time RTOS mobile robot controlled via PS4 Bluetooth link.",
	},
	{
		slug: "fpga-synthesizer",
		category: "Hardware / FPGA",
		date: "Jul 2024",
		title: "Sub-10ns FPGA 1PPS Frequency Synthesizer",
		description:
			"Verilog 1PPS synchronization module on a Tang Nano 20K FPGA achieving 6.5–9.0 ns timing precision against Caesium atomic clocks, verified via Allan deviation.",
		tags: ["Verilog", "Tang Nano 20K FPGA", "6.5–9.0 ns Sync", "Allan Deviation"],
		previewType: "image",
		previewSrc:
			"https://opengraph.githubassets.com/1/ryryry-3302/fpga_frequency_synthesizer",
		previewAlt: "FPGA frequency synthesizer repository overview.",
	},
	{
		slug: "flair-ai",
		category: "Applied AI",
		date: "Mar 2025",
		title: "Flair AI — Real-Time Multimodal Voice & Grading Agent",
		description:
			"End-to-end multimodal writing and bilingual voice-feedback system built for 826 Valencia (~400 students) using Gemini, Brainbase, Twilio, and React.",
		tags: ["Gemini", "Twilio", "React", "WebSockets"],
		previewType: "image",
		previewSrc: "/flairaicover.png",
		previewAlt: "Flair AI writing assistant cover image.",
		award: "1st Place · $1,500 · AI for Good Hackathon, San Francisco",
	},
];

function Preview({ project }: { project: Project }) {
	return (
		<div className="relative aspect-[16/10] overflow-hidden border-b border-zinc-200/80 bg-zinc-950 dark:border-zinc-800/80">
			{project.previewType === "video" ? (
				<video
					className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
					autoPlay
					muted
					loop
					playsInline
					preload="metadata"
					poster={project.previewPoster}
					aria-label={project.previewAlt}
				>
					<source src={project.previewSrc} />
				</video>
			) : (
				<img
					src={project.previewSrc}
					alt={project.previewAlt}
					loading="lazy"
					className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
				/>
			)}
			<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
		</div>
	);
}

export function ProjectCarousel() {
	return (
		<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{projects.map((project, index) => (
				<motion.div
					key={project.slug}
					initial={false}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, margin: "-40px" }}
					transition={{ duration: 0.35, delay: index * 0.03 }}
					className="h-full"
				>
					<Card className="group flex h-full flex-col">
						<Link
							href={`/projects/${project.slug}`}
							className="flex h-full flex-col"
						>
							<Preview project={project} />

							<div className="flex flex-1 flex-col justify-between p-6">
								<div>
									<div className="flex items-center justify-between gap-3">
										<span className="rounded-md border border-zinc-200 bg-zinc-100/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
											{project.category}
										</span>
										<span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
											{project.date}
										</span>
									</div>

									{project.award ? (
										<div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-amber-300/60 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
											<Trophy className="h-3 w-3 shrink-0" />
											<span>{project.award}</span>
										</div>
									) : null}

									<h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-sky-400">
										{project.title}
									</h3>

									<p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
										{project.description}
									</p>
								</div>

								<div className="mt-6">
									<div className="flex flex-wrap gap-1.5">
										{project.tags.map((tag) => (
											<span
												key={tag}
												className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-zinc-800/80 dark:text-zinc-300"
											>
												{tag}
											</span>
										))}
									</div>

									<div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-zinc-900 transition-colors group-hover:text-blue-600 dark:text-zinc-200 dark:group-hover:text-sky-400">
										<span>Read case study</span>
										<ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
									</div>
								</div>
							</div>
						</Link>
					</Card>
				</motion.div>
			))}
		</div>
	);
}

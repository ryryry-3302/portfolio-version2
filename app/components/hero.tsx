"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

const highlights = [
	{
		label: "Robot Learning & Sim-to-Real",
		value: "Genesis World, Tactile RL & Bimanual DLO · NUS M.Sc.",
	},
	{
		label: "SLAM & Data Flywheel",
		value: "Stereo ORB-SLAM3 & 100+ Hr SF Fold Dataset · ZeroshotData (SF)",
	},
	{
		label: "Autonomy & Edge AI",
		value: "3D Scene Graph Planning & 40+ LLMs Benchmarked · DSO",
	},
	{
		label: "Academic & Exchange",
		value: "B.Eng First Class Hons (4.75/5.0) · Stanford Visiting Student",
	},
];

export function Hero() {
	return (
		<section
			id="home"
			className="relative overflow-hidden border-b border-zinc-200/80 px-6 pb-16 pt-28 md:pb-24 md:pt-36 dark:border-zinc-800/80"
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(113,113,122,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(113,113,122,0.08)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_55%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(161,161,170,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(161,161,170,0.08)_1px,transparent_1px)]"
			/>

			<div className="relative mx-auto max-w-6xl">
				<motion.div
					initial={false}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.35 }}
				>
					<button
						type="button"
						onClick={() =>
							document
								.getElementById("visa-info")
								?.scrollIntoView({ behavior: "smooth", block: "center" })
						}
						className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-sm transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
					>
						<span className="relative flex h-2 w-2">
							<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
							<span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
						</span>
						<span>
							San Francisco Bay Area &amp; Singapore ·{" "}
							<span className="font-semibold text-zinc-900 dark:text-zinc-100">
								US H-1B1 Visa Eligible
							</span>{" "}
							(No Lottery)
						</span>
						<ArrowDownRight className="h-3.5 w-3.5 text-zinc-400" />
					</button>
				</motion.div>

				<motion.div
					initial={false}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.35 }}
					className="mt-8 max-w-4xl"
				>
					<p className="font-mono text-xs uppercase tracking-widest text-blue-600 sm:text-sm dark:text-sky-400">
						Robotics Software Engineer · Robotics Engineer · Embodied AI Research
					</p>
					<div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
						<h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-zinc-50">
							Ryan Leong
						</h1>
						<span className="font-mono text-xs text-zinc-500 sm:text-sm dark:text-zinc-400">
							Leong Ko Ryan Jasper
						</span>
					</div>
					<p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-600 md:text-lg dark:text-zinc-400">
						Building across the physical AI stack — from{" "}
						<span className="font-medium text-zinc-900 dark:text-zinc-200">
							Genesis World
						</span>{" "}
						physics simulation,{" "}
						<span className="font-medium text-zinc-900 dark:text-zinc-200">
							tactile sensing
						</span>
						, and{" "}
						<span className="font-medium text-zinc-900 dark:text-zinc-200">
							PyTorch RL
						</span>{" "}
						for bimanual deformable-object manipulation at NUS to stereo
						visual-inertial{" "}
						<span className="font-medium text-zinc-900 dark:text-zinc-200">
							ORB-SLAM3
						</span>
						, 100+ hour robot demonstration data pipelines, and real-time
						hardware bring-up across San Francisco and Singapore.
					</p>
				</motion.div>

				<motion.div
					initial={false}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.35 }}
					className="mt-8 flex flex-wrap items-center gap-3"
				>
					<Link
						href="mailto:ryan.leong@u.nus.edu"
						className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
					>
						<Mail className="h-4 w-4" />
						Get in Touch
					</Link>
					<Link
						href="/ryan_leong_robotics_resume_us.pdf"
						target="_blank"
						rel="noopener noreferrer"
						download
						className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-800 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
					>
						<Download className="h-4 w-4" />
						Download Resume
					</Link>
					<Link
						href="/projects"
						className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100"
					>
						Explore Projects
						<ArrowRight className="h-4 w-4" />
					</Link>
					<div className="flex items-center gap-2 sm:ml-2">
						<Link
							href="https://github.com/ryryry-3302"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="GitHub"
							className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
						>
							<Github className="h-4 w-4" />
						</Link>
						<Link
							href="https://www.linkedin.com/in/ryanjasperkoleong/"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="LinkedIn"
							className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
						>
							<Linkedin className="h-4 w-4" />
						</Link>
					</div>
				</motion.div>

				<motion.div
					initial={false}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.35 }}
					className="mt-14 grid grid-cols-1 gap-6 border-t border-zinc-200/80 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-zinc-800/80"
				>
					{highlights.map((item) => (
						<div key={item.label}>
							<p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
								{item.label}
							</p>
							<p className="mt-1.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
								{item.value}
							</p>
						</div>
					))}
				</motion.div>
			</div>
		</section>
	);
}

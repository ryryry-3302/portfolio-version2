"use client";

import { motion } from "framer-motion";
import { Bot, Cloud, Code2, Cpu, Eye, Wrench } from "lucide-react";
import { Card } from "./card";

interface SkillCategory {
	title: string;
	icon: React.ReactNode;
	skills: string[];
}

const skillCategories: SkillCategory[] = [
	{
		title: "Robot Learning & Embodied AI",
		icon: <Bot className="h-4 w-4 text-blue-600 dark:text-sky-400" />,
		skills: [
			"Genesis World Simulation",
			"PyTorch Reinforcement Learning",
			"Bimanual Manipulation",
			"Deformable Linear Objects (DLO)",
			"Tactile Sensing",
			"Sim-to-Real Transfer",
			"3D Scene Graphs",
			"Agentic Task Planning",
			"Local LLMs (llama.cpp)",
		],
	},
	{
		title: "Robotics, SLAM & Perception",
		icon: <Eye className="h-4 w-4 text-blue-600 dark:text-sky-400" />,
		skills: [
			"ROS 2 / ROS",
			"DDS Middleware",
			"Gazebo",
			"ORB-SLAM3",
			"Visual-Inertial Odometry (VIO)",
			"Camera–IMU Calibration (Kalibr)",
			"Allan Variance Analysis",
			"DepthAI / OAK-D Stereo",
			"RPLIDAR / RViz",
			"OpenCV",
		],
	},
	{
		title: "Core Languages & ML Systems",
		icon: <Code2 className="h-4 w-4 text-blue-600 dark:text-sky-400" />,
		skills: [
			"Python",
			"C / C++",
			"PyTorch",
			"NumPy / Pandas",
			"TypeScript / JavaScript",
			"FastAPI / Flask",
			"React / Next.js",
			"SQL (PostgreSQL)",
			"pytest",
			"Bash",
		],
	},
	{
		title: "Robotics Data & Cloud Infrastructure",
		icon: <Cloud className="h-4 w-4 text-blue-600 dark:text-sky-400" />,
		skills: [
			"100+ Hr Multimodal Pipelines",
			"Rerun Visualization",
			"Mosaic Dataset Sharding",
			"GCP (GKE, Cloud Run, Pub/Sub, IAM)",
			"Kubernetes (K8s)",
			"Terraform",
			"Docker",
			"GitHub Actions CI/CD",
			"Linux",
			"Tailscale",
		],
	},
	{
		title: "Embedded Real-Time & Firmware",
		icon: <Cpu className="h-4 w-4 text-blue-600 dark:text-sky-400" />,
		skills: [
			"STM32",
			"FreeRTOS",
			"Keil RTX RTOS",
			"Verilog / FPGA (Tang Nano 20K, Basys 3)",
			"Embedded Linux (Orange Pi / RPi)",
			"CAN Bus",
			"MIPI CSI-2",
			"I2C / SPI / UART",
			"MQTT",
			"Hardware Frame Sync",
		],
	},
	{
		title: "Hardware Design, CAD & Bring-Up",
		icon: <Wrench className="h-4 w-4 text-blue-600 dark:text-sky-400" />,
		skills: [
			"UMI Gripper Integration",
			"Piper 6-DoF Arm Calibration",
			"Helmholtz Coil Field Design",
			"KiCad Schematic & PCB Layout",
			"Board Bring-Up & Soldering",
			"Oscilloscope & Logic Debugging",
			"Onshape CAD",
			"3D Printing",
			"NI GPIB / PyVISA",
		],
	},
];

export function SkillsGrid() {
	return (
		<div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
			{skillCategories.map((category, index) => (
				<motion.div
					key={category.title}
					initial={false}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, margin: "-40px" }}
					transition={{ duration: 0.35, delay: index * 0.03 }}
					className="h-full"
				>
					<Card className="h-full">
						<div className="flex h-full flex-col p-6">
							<div className="mb-5 flex items-center gap-3">
								<div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
									{category.icon}
								</div>
								<h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
									{category.title}
								</h3>
							</div>

							<ul className="flex flex-wrap gap-2">
								{category.skills.map((skill) => (
									<li
										key={skill}
										className="rounded-md border border-zinc-200/80 bg-zinc-100/80 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
									>
										{skill}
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

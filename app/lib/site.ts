const rawSiteUrl =
	process.env.NEXT_PUBLIC_SITE_URL ??
	(process.env.VERCEL_PROJECT_PRODUCTION_URL
		? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
		: "https://ryan-leong-portfolio.vercel.app");

export const SITE_URL = rawSiteUrl.replace(/\/$/, "");

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const SITE_CONFIG = {
	name: "Ryan Leong",
	fullName: "Leong Ko Ryan Jasper",
	alternateNames: ["Leong Ko Ryan Jasper", "Ryan Jasper Ko Leong"],
	email: "ryan.leong@u.nus.edu",
	jobTitle:
		"Robotics Software Engineer & Embodied AI Research Engineer",
	headline:
		"Robotics Software Engineer · Robotics Engineer · Embodied AI Research",
	description:
		"Leong Ko Ryan Jasper (Ryan Leong) — Robotics Software Engineer, Robotics Engineer, and Embodied AI Researcher (NUS M.Sc. & First Class Honours, ex-ZeroshotData San Francisco, DSO National Laboratories, Stanford Visiting Student). PyTorch RL, Genesis World simulation, bimanual DLO manipulation, tactile sensing, C++, ROS 2, and ORB-SLAM3 VIO. US H-1B1 eligible.",
	targetRoles: [
		"Robotics Software Engineer",
		"Robotics Engineer",
		"Embodied AI Research Engineer",
		"Robot Learning Research Engineer",
		"Robotic Manipulation & Perception Engineer",
	],
	locations: [
		"San Francisco Bay Area, CA",
		"United States (H-1B1 Visa Eligible — No Lottery)",
		"Singapore",
	],
	socials: {
		github: "https://github.com/ryryry-3302",
		linkedin: "https://www.linkedin.com/in/ryanjasperkoleong/",
		huggingface: "https://huggingface.co/datasets/zeroshotdata/sf_fold",
		resumeUs: `${SITE_URL}/ryan_leong_robotics_resume_us.pdf`,
	},
	awards: [
		"1st Place ($1,500), AI for Good Hackathon — San Francisco (Flair AI)",
		"BrainHack 2026 RoboVerse Finalist",
		"Dean's List (2/2 eligible semesters), National University of Singapore",
		"Engineering Scholars Programme, National University of Singapore",
	],
	knowsAbout: [
		"Embodied AI",
		"Robot Learning",
		"Robotic Manipulation",
		"Bimanual Manipulation",
		"Deformable Linear Objects (DLO)",
		"Tactile Sensing",
		"Sim-to-Real Transfer",
		"Genesis World",
		"PyTorch",
		"Reinforcement Learning",
		"ROS 2",
		"DDS",
		"C++",
		"Python",
		"ORB-SLAM3",
		"Visual-Inertial Odometry (VIO)",
		"Multi-Sensor Fusion",
		"Kalibr",
		"DepthAI / OAK-D",
		"3D Scene Graphs",
		"Local LLMs",
		"Multimodal Robot Datasets",
		"Rerun",
		"Kubernetes",
		"Terraform",
		"GCP",
		"STM32",
		"FreeRTOS",
		"Verilog FPGA",
		"CAN Bus",
		"MIPI CSI-2",
		"KiCad PCB Design",
	],
	hiringFaqs: [
		{
			question: "What robotics roles and start timelines is Ryan Leong targeting?",
			answer:
				"Ryan Leong is targeting Robotics Software Engineer, Robotics Engineer, and Research Engineer roles in Embodied AI, Robot Learning, Robotic Manipulation, Perception/SLAM, and Autonomy. He is pursuing his M.Sc. in Computer Engineering (Machine Intelligence Applications) at the National University of Singapore (graduating July 2027) after completing his B.Eng. (First Class Honours, 4.75/5.0 GPA) in June 2026, and is available for full-time engineering roles and research collaborations.",
		},
		{
			question:
				"Is Ryan Leong authorized to work in the United States (San Francisco Bay Area / US robotics hubs)?",
			answer:
				"Yes. As a Singapore Citizen, Ryan Leong is eligible for the US H-1B1 treaty visa under the US–Singapore Free Trade Agreement. Unlike the standard H-1B lottery, H-1B1 has a dedicated annual quota that is historically undersubscribed and available year-round, offering fast-track sponsorship comparable to TN and E-3 visas. He previously worked full-time on-site in San Francisco, CA at ZeroshotData and studied at Stanford University in Stanford, CA, and is open to roles across the San Francisco Bay Area, US robotics hubs, and Singapore.",
		},
		{
			question:
				"What sim-to-real, robot learning, and embodied AI experience does he have?",
			answer:
				"As a Research Assistant at NUS (supervised by Prof Xingyu Liu and Yutong Li), he builds Genesis World simulation scenes, demonstration data pipelines, and PyTorch reinforcement learning training/evaluation loops with tactile sensing for bimanual manipulation of deformable linear objects (cables and ropes). At DSO National Laboratories, he built a SayPlan/LookPlanGraph-inspired agentic robot task-planning harness integrating local LLM tool use, DDS middleware, hierarchical 3D scene graphs, embodiment simulators, and a reproducible benchmark across 40+ compact language models.",
		},
		{
			question:
				"What real-robot hardware, SLAM, and production data-flywheel systems has he shipped?",
			answer:
				"At ZeroshotData in San Francisco, Ryan integrated stereo visual-inertial ORB-SLAM3 onto a UMI gripper using OAK-D cameras and Kalibr camera–IMU calibration, built Python processing pipelines (validation, ORB-SLAM3 execution, Rerun visualization, Mosaic sharding) for 100+ hours of robot-folding demonstrations in the public SF Fold dataset, deployed 20+ containerized GCP/Kubernetes/Terraform fleet services, automated calibration with a Piper 6-DoF arm, engineered a 1.5 m range 6-DoF electromagnetic tracking system (1 cm / 5° accuracy) with custom KiCad PCBs and STM32 firmware, and previously built a 6.5–9.0 ns Verilog FPGA 1PPS synthesizer at A*STAR.",
		},
	],
} as const;

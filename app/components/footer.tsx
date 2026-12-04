import Link from "next/link";

const footerLinks = [
	{ label: "Projects", href: "/projects" },
	{ label: "Contact", href: "/contact" },
	{
		label: "Resume",
		href: "/ryan_leong_robotics_resume_us.pdf",
		external: true,
	},
	{
		label: "GitHub",
		href: "https://github.com/ryryry-3302",
		external: true,
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/ryanjasperkoleong/",
		external: true,
	},
	{
		label: "Email",
		href: "mailto:ryan.leong@u.nus.edu",
		external: false,
	},
];

export function Footer() {
	return (
		<footer className="border-t border-zinc-200/80 bg-white/60 dark:border-zinc-800/80 dark:bg-[#09090B]">
			<div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
				<div>
					<p className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
						Leong Ko Ryan Jasper
					</p>
					<p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
						Robotics Software Engineer — Embodied AI &amp; Robot Learning
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
					{footerLinks.map((link) => (
						<Link
							key={link.label}
							href={link.href}
							target={link.external ? "_blank" : undefined}
							rel={link.external ? "noopener noreferrer" : undefined}
							className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
						>
							{link.label}
						</Link>
					))}
				</div>
			</div>
		</footer>
	);
}

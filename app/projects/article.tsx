import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "./data";

type Props = {
	project: Project;
};

export const Article: React.FC<Props> = ({ project }) => {
	return (
		<Link
			href={`/projects/${project.slug}`}
			className="group block rounded-2xl border border-zinc-200/80 bg-white p-6 transition-colors hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-[#111114] dark:hover:border-zinc-700"
		>
			<div className="mb-3 flex items-center justify-between gap-2">
				<span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
					{project.date ? (
						<time dateTime={new Date(project.date).toISOString()}>
							{Intl.DateTimeFormat("en-US", {
								month: "short",
								year: "numeric",
							}).format(new Date(project.date))}
						</time>
					) : (
						<span>Soon</span>
					)}
				</span>
			</div>
			<h2 className="text-lg font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-sky-400">
				{project.title}
			</h2>
			<p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
				{project.description}
			</p>
			<div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900 group-hover:text-blue-600 dark:text-zinc-200 dark:group-hover:text-sky-400">
				<span>Read case study</span>
				<ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
			</div>
		</Link>
	);
};

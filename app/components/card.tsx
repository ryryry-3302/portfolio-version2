import type { PropsWithChildren } from "react";

interface CardProps extends PropsWithChildren {
	className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = "" }) => {
	return (
		<div
			className={`overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 hover:border-zinc-300 hover:shadow-[0_6px_20px_rgba(0,0,0,0.04)] dark:border-zinc-800/80 dark:bg-[#111114] dark:shadow-none dark:hover:border-zinc-700 ${className}`}
		>
			{children}
		</div>
	);
};

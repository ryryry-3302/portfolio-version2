// @ts-nocheck
"use client";

import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import { MediaCarousel, ResourceLinks } from "./project-media";
import { useMDXComponent } from "./use-mdx-component";

function clsx(...args: any) {
	return args.filter(Boolean).join(" ");
}

const components = {
	h1: ({ className, ...props }) => (
		<h1
			className={clsx(
				"mt-2 scroll-m-20 text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-50",
				className,
			)}
			{...props}
		/>
	),
	h2: ({ className, ...props }) => (
		<h2
			className={clsx(
				"mt-12 scroll-m-20 border-b border-zinc-200/80 pb-3 text-2xl font-semibold tracking-tight text-zinc-900 first:mt-0 md:text-3xl dark:border-zinc-800/80 dark:text-zinc-100",
				className,
			)}
			{...props}
		/>
	),
	h3: ({ className, ...props }) => (
		<h3
			className={clsx(
				"mt-10 scroll-m-20 text-xl font-semibold tracking-tight text-zinc-900 md:text-2xl dark:text-zinc-100",
				className,
			)}
			{...props}
		/>
	),
	h4: ({ className, ...props }) => (
		<h4
			className={clsx(
				"mt-8 scroll-m-20 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100",
				className,
			)}
			{...props}
		/>
	),
	h5: ({ className, ...props }) => (
		<h5
			className={clsx(
				"mt-6 scroll-m-20 text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100",
				className,
			)}
			{...props}
		/>
	),
	h6: ({ className, ...props }) => (
		<h6
			className={clsx(
				"mt-6 scroll-m-20 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100",
				className,
			)}
			{...props}
		/>
	),
	a: ({ className, ...props }) => (
		<Link
			className={clsx(
				"font-medium text-blue-600 underline decoration-blue-600/35 underline-offset-4 transition-colors hover:text-blue-700 dark:text-sky-400 dark:decoration-sky-400/35 dark:hover:text-sky-300",
				className,
			)}
			{...props}
		/>
	),
	p: ({ className, ...props }) => (
		<p
			className={clsx(
				"max-w-3xl text-base leading-7 text-zinc-700 dark:text-zinc-300 [&:not(:first-child)]:mt-4",
				className,
			)}
			{...props}
		/>
	),
	ul: ({ className, ...props }) => (
		<ul
			className={clsx("my-5 ml-1 list-none space-y-2.5", className)}
			{...props}
		/>
	),
	ol: ({ className, ...props }) => (
		<ol
			className={clsx(
				"my-5 ml-6 list-decimal space-y-2.5 text-base text-zinc-700 dark:text-zinc-300",
				className,
			)}
			{...props}
		/>
	),
	li: ({ className, ...props }) => (
		<li
			className={clsx(
				"mt-2 flex items-start gap-3 text-base leading-7 text-zinc-700 dark:text-zinc-300",
				className,
			)}
			{...props}
		>
			<span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-sky-400" />
			<div className="min-w-0 flex-1">{props.children}</div>
		</li>
	),
	blockquote: ({ className, ...props }) => (
		<blockquote
			className={clsx(
				"mt-6 rounded-xl border border-zinc-200 bg-zinc-100/70 px-5 py-4 text-sm italic text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300",
				className,
			)}
			{...props}
		/>
	),
	img: ({
		className,
		alt,
		...props
	}: React.ImgHTMLAttributes<HTMLImageElement>) => (
		// eslint-disable-next-line @next/next/no-img-element
		<img
			className={clsx(
				"my-8 rounded-xl border border-zinc-200/80 bg-zinc-950 dark:border-zinc-800/80",
				className,
			)}
			alt={alt}
			{...props}
		/>
	),
	video: ({
		className,
		...props
	}: React.VideoHTMLAttributes<HTMLVideoElement>) => (
		<video
			className={clsx(
				"my-8 rounded-xl border border-zinc-200/80 bg-zinc-950 dark:border-zinc-800/80",
				className,
			)}
			{...props}
		/>
	),
	iframe: ({
		className,
		...props
	}: React.IframeHTMLAttributes<HTMLIFrameElement>) => (
		<iframe
			className={clsx(
				"my-8 rounded-xl border border-zinc-200/80 bg-zinc-950 dark:border-zinc-800/80",
				className,
			)}
			{...props}
		/>
	),
	hr: ({ ...props }) => (
		<hr
			className="my-6 border-zinc-200 md:my-8 dark:border-zinc-800"
			{...props}
		/>
	),
	table: ({ className, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
		<div className="my-6 w-full overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
			<table className={clsx("w-full text-sm", className)} {...props} />
		</div>
	),
	tr: ({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
		<tr
			className={clsx(
				"m-0 border-t border-zinc-200 p-0 even:bg-zinc-50 dark:border-zinc-800 dark:even:bg-zinc-900/50",
				className,
			)}
			{...props}
		/>
	),
	th: ({ className, ...props }) => (
		<th
			className={clsx(
				"border-b border-zinc-200 bg-zinc-100/70 px-4 py-2.5 text-left font-semibold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 [&[align=center]]:text-center [&[align=right]]:text-right",
				className,
			)}
			{...props}
		/>
	),
	td: ({ className, ...props }) => (
		<td
			className={clsx(
				"px-4 py-2.5 text-left text-zinc-700 dark:text-zinc-300 [&[align=center]]:text-center [&[align=right]]:text-right",
				className,
			)}
			{...props}
		/>
	),
	pre: ({ className, ...props }) => (
		<pre
			className={clsx(
				"mb-4 mt-6 overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950 py-4 text-zinc-100",
				className,
			)}
			{...props}
		/>
	),
	code: ({ className, ...props }) => (
		<code
			className={clsx(
				"relative rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200",
				className,
			)}
			{...props}
		/>
	),
	Image: ({ className, ...props }: any) => (
		<Image className={clsx("rounded-xl", className)} {...props} />
	),
	MediaCarousel,
	ResourceLinks,
};

interface MdxProps {
	code: string;
}

export function Mdx({ code }: MdxProps) {
	const Component = useMDXComponent(code);

	if (!Component) {
		return <div className="mdx project-writeup" />;
	}

	return (
		<div className="mdx project-writeup">
			<Component components={components} />
		</div>
	);
}

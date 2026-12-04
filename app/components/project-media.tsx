"use client";

import {
	ChevronLeft,
	ChevronRight,
	ExternalLink,
	Maximize2,
	X,
} from "lucide-react";
import { useEffect, useState } from "react";

type MediaItem = {
	type: "image" | "video";
	src: string;
	poster?: string;
	alt: string;
	caption: string;
};

type ResourceLink = {
	label: string;
	href: string;
	description?: string;
};

function MediaAsset({
	item,
	expanded = false,
}: {
	item: MediaItem;
	expanded?: boolean;
}) {
	if (item.type === "video") {
		return (
			<video
				key={`${item.src}-${expanded ? "expanded" : "inline"}`}
				className="h-full w-full object-contain"
				controls={expanded}
				autoPlay={!expanded}
				muted
				loop={!expanded}
				playsInline
				preload="metadata"
				poster={item.poster}
				aria-label={item.alt}
			>
				<source src={item.src} />
				Your browser does not support the video tag.
			</video>
		);
	}

	return (
		<img
			key={item.src}
			src={item.src}
			alt={item.alt}
			loading="lazy"
			className="h-full w-full object-contain"
		/>
	);
}

export function MediaCarousel({
	items,
	title,
}: {
	items: MediaItem[];
	title?: string;
}) {
	const [active, setActive] = useState(0);
	const [expanded, setExpanded] = useState(false);
	const item = items[active];

	const goTo = (direction: -1 | 1) => {
		setActive((current) => (current + direction + items.length) % items.length);
	};

	useEffect(() => {
		if (!expanded) return;

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setExpanded(false);
			if (event.key === "ArrowLeft") goTo(-1);
			if (event.key === "ArrowRight") goTo(1);
		};

		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [expanded, items.length]);

	if (items.length === 0 || !item) return null;

	return (
		<figure className="project-media my-8 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm dark:border-zinc-800/80 dark:bg-[#111114]">
			{title ? (
				<div className="flex items-center justify-between border-b border-zinc-200/80 px-4 py-3 md:px-5 dark:border-zinc-800/80">
					<figcaption className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
						{title}
					</figcaption>
					{items.length > 1 ? (
						<span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
							{active + 1} / {items.length}
						</span>
					) : null}
				</div>
			) : null}

			<div className="relative bg-zinc-950">
				<button
					type="button"
					onClick={() => setExpanded(true)}
					className="group relative block aspect-video w-full overflow-hidden"
				>
					<MediaAsset item={item} />
					<span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/60 text-white backdrop-blur transition-colors group-hover:border-white/40 group-hover:bg-black/80">
						<Maximize2 className="h-4 w-4" />
						<span className="sr-only">Expand media</span>
					</span>
				</button>

				{items.length > 1 ? (
					<>
						<button
							type="button"
							onClick={() => goTo(-1)}
							className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg border border-white/15 bg-black/60 text-white backdrop-blur transition-colors hover:border-white/40 hover:bg-black/80"
						>
							<ChevronLeft className="h-5 w-5" />
							<span className="sr-only">Previous media</span>
						</button>
						<button
							type="button"
							onClick={() => goTo(1)}
							className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg border border-white/15 bg-black/60 text-white backdrop-blur transition-colors hover:border-white/40 hover:bg-black/80"
						>
							<ChevronRight className="h-5 w-5" />
							<span className="sr-only">Next media</span>
						</button>
					</>
				) : null}
			</div>

			<div className="space-y-4 px-4 py-4 md:px-5">
				<p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
					{item.caption}
				</p>

				{items.length > 1 ? (
					<div className="grid grid-cols-3 gap-2 md:grid-cols-6">
						{items.map((media, index) => (
							<button
								type="button"
								key={media.src}
								onClick={() => setActive(index)}
								className={`aspect-video overflow-hidden rounded-lg border bg-zinc-950 transition-all ${
									index === active
										? "border-blue-600 ring-2 ring-blue-600/30 dark:border-sky-400 dark:ring-sky-400/30"
										: "border-zinc-200 opacity-75 hover:opacity-100 dark:border-zinc-800"
								}`}
							>
								<MediaAsset item={media} />
								<span className="sr-only">Show {media.caption}</span>
							</button>
						))}
					</div>
				) : null}
			</div>

			{expanded ? (
				<div className="fixed inset-0 z-[10050] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md">
					<button
						type="button"
						onClick={() => setExpanded(false)}
						className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
					>
						<X className="h-5 w-5" />
						<span className="sr-only">Close expanded media</span>
					</button>
					<div className="max-h-[86vh] w-full max-w-6xl">
						<div className="aspect-video overflow-hidden rounded-xl border border-white/15 bg-black">
							<MediaAsset item={item} expanded />
						</div>
						<p className="mt-4 text-sm leading-relaxed text-zinc-300">
							{item.caption}
						</p>
					</div>
				</div>
			) : null}
		</figure>
	);
}

export function ResourceLinks({ links }: { links: ResourceLink[] }) {
	return (
		<div className="my-8 grid gap-3 sm:grid-cols-2">
			{links.map((link) => (
				<a
					key={link.href}
					href={link.href}
					target="_blank"
					rel="noopener noreferrer"
					className="group rounded-xl border border-zinc-200/80 bg-white p-4 no-underline shadow-sm transition-colors hover:border-blue-600/50 hover:bg-zinc-50 dark:border-zinc-800/80 dark:bg-[#111114] dark:hover:border-sky-400/50 dark:hover:bg-zinc-900"
				>
					<span className="flex items-center justify-between gap-4 text-sm font-semibold text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-sky-400">
						{link.label}
						<ExternalLink className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
					</span>
					{link.description ? (
						<span className="mt-1.5 block text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
							{link.description}
						</span>
					) : null}
				</a>
			))}
		</div>
	);
}

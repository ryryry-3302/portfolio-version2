"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import React from "react";

export const VisaInfo: React.FC = () => {
	return (
		<motion.section
			id="visa-info"
			initial={false}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-40px" }}
			transition={{ duration: 0.35 }}
			className="scroll-mt-24 px-6 py-4"
		>
			<div className="mx-auto max-w-6xl rounded-2xl border border-zinc-200/80 bg-zinc-100/70 p-6 md:p-8 dark:border-zinc-800/80 dark:bg-zinc-900/60">
				<div className="flex flex-wrap items-center justify-between gap-2">
					<div className="flex items-center gap-2.5">
						<ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
						<h3 className="font-mono text-xs uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
							US &amp; Global Work Authorization — H-1B1 Treaty Eligibility
						</h3>
					</div>
					<span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
						San Francisco Bay Area · US · Singapore
					</span>
				</div>

				<div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
					<div>
						<p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
							H-1B1 (Singapore / Chile)
						</p>
						<p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
							Dedicated annual treaty quota under the US–Singapore FTA. Unlike
							the H-1B lottery, H-1B1 is historically undersubscribed and
							typically available year-round.
						</p>
					</div>
					<div>
						<p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
							Treaty Parity (TN / E-3)
						</p>
						<p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
							Like the TN (Canada/Mexico) and E-3 (Australia) visas, H-1B1 is
							specialty-occupation specific, requires only a standard job offer,
							and bypasses the cap lottery.
						</p>
					</div>
					<div>
						<p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
							SF Bay Area &amp; Singapore Ready
						</p>
						<p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
							Prior full-time on-site robotics engineering in San Francisco, CA
							(ZeroshotData) and study at Stanford, CA — streamlined sponsorship
							for US and Singapore teams.
						</p>
					</div>
				</div>
			</div>
		</motion.section>
	);
};

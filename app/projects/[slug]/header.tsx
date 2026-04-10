"use client";
import { ArrowLeft, Eye, Github, Globe, ExternalLink } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type Props = {
	project: {
		url?: string;
		title: string;
		description: string;
		repository?: string;
	};
	views: number;
};

export const Header: React.FC<Props> = ({ project, views }) => {
	const ref = useRef<HTMLElement>(null);
	const [isIntersecting, setIntersecting] = useState(true);

	const links: { label: string; href: string; icon: React.ReactNode }[] = [];
	if (project.repository) {
		links.push({
			label: "GitHub",
			href: `https://github.com/${project.repository}`,
			icon: <Github className="w-4 h-4" />,
		});
	}
	if (project.url) {
		links.push({
			label: "Live Site",
			href: project.url,
			icon: <Globe className="w-4 h-4" />,
		});
	}

	useEffect(() => {
		if (!ref.current) return;
		const observer = new IntersectionObserver(([entry]) =>
			setIntersecting(entry.isIntersecting),
		);
		observer.observe(ref.current);
		return () => observer.disconnect();
	}, []);

	return (
		<header
			ref={ref}
			className="relative isolate overflow-hidden bg-black"
		>
			{/* Top nav */}
			<div
				className={`fixed inset-x-0 top-0 z-50 duration-300 border-b ${
					isIntersecting
						? "bg-transparent border-transparent"
						: "bg-black/80 backdrop-blur-xl border-zinc-800/50"
				}`}
			>
				<div className="container flex flex-row-reverse items-center justify-between p-5 mx-auto max-w-7xl">
					<div className="flex items-center gap-5">
						<span
							title="View counter for this page"
							className={`flex items-center gap-1.5 text-sm transition-colors ${
								isIntersecting
									? "text-zinc-500 hover:text-zinc-300"
									: "text-zinc-600 hover:text-zinc-400"
							}`}
						>
							<Eye className="w-4 h-4" />
							{Intl.NumberFormat("en-US", { notation: "compact" }).format(views)}
						</span>

						{project.repository && (
							<Link
								target="_blank"
								href={`https://github.com/${project.repository}`}
								className={`transition-colors ${
									isIntersecting
										? "text-zinc-500 hover:text-zinc-200"
										: "text-zinc-600 hover:text-zinc-900"
								}`}
							>
								<Github className="w-5 h-5" />
							</Link>
						)}
					</div>

					<Link
						href="/projects"
						className={`group flex items-center gap-2 text-sm transition-colors ${
							isIntersecting
								? "text-zinc-500 hover:text-zinc-200"
								: "text-zinc-600 hover:text-zinc-900"
						}`}
					>
						<ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 duration-200" />
						Projects
					</Link>
				</div>
			</div>

			{/* Hero content */}
			<div className="relative pt-32 pb-20 px-6">
				{/* Background gradient */}
				<div className="absolute inset-0 bg-gradient-to-b from-zinc-900/20 via-black to-black pointer-events-none" />
				<div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />
				{/* Top glow */}
				<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-b from-blue-500/8 to-transparent pointer-events-none blur-3xl" />

				<div className="relative container mx-auto max-w-3xl text-center">
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
					>
						<h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white font-display mb-6">
							{project.title}
						</h1>
						<p className="text-base md:text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto">
							{project.description}
						</p>
					</motion.div>

					{links.length > 0 && (
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
							className="mt-8 flex items-center justify-center gap-4 flex-wrap"
						>
							{links.map((link) => (
								<Link
									target="_blank"
									key={link.label}
									href={link.href}
									className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-zinc-300 hover:text-white rounded-xl bg-zinc-800/60 hover:bg-zinc-700/60 border border-zinc-700/50 hover:border-zinc-500/50 transition-all duration-200"
								>
									{link.icon}
									{link.label}
									<ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
								</Link>
							))}
						</motion.div>
					)}
				</div>
			</div>

			{/* Bottom fade */}
			<div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800/60 to-transparent" />
		</header>
	);
};

"use client";

import Link from "next/link";
import React, { Suspense, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowRight, Github, Linkedin, Twitter, Code2, Layers, Zap } from "lucide-react";
import Particles from "./components/particles";

// Dynamically import 3D scene (no SSR)
const HeroScene = dynamic(() => import("./components/scene"), {
	ssr: false,
	loading: () => <div className="w-full h-full" />,
});

const techStack = [
	"TypeScript", "React", "Next.js", "Node.js",
	"PostgreSQL", "Redis", "Go", "Kubernetes",
];

const features = [
	{
		icon: <Code2 className="w-5 h-5" />,
		title: "Full-Stack Engineering",
		desc: "End-to-end application development from scalable APIs to polished UIs.",
	},
	{
		icon: <Layers className="w-5 h-5" />,
		title: "Cloud-Native Architecture",
		desc: "Designing distributed systems that scale with reliability and speed.",
	},
	{
		icon: <Zap className="w-5 h-5" />,
		title: "Developer Experience",
		desc: "Building tools and platforms that empower engineering teams.",
	},
];

const staggerContainer = {
	hidden: { opacity: 0 },
	show: {
		opacity: 1,
		transition: { staggerChildren: 0.1, delayChildren: 0.3 },
	},
};

const fadeUp = {
	hidden: { opacity: 0, y: 24 },
	show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const navigation = [
	{ name: "Projects", href: "/projects" },
	{ name: "About", href: "/about" },
	{ name: "Contact", href: "/contact" },
];

export default function Home() {
	return (
		<div className="relative flex flex-col bg-black min-h-screen overflow-hidden">
			{/* 3D Background Canvas */}
			<div className="absolute inset-0 z-0">
				<HeroScene />
			</div>

			{/* Gradient overlays */}
			<div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/60 via-transparent to-black pointer-events-none" />
			<div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none" />

			{/* Grid pattern */}
			<div className="absolute inset-0 z-[1] bg-grid opacity-30 pointer-events-none" />

			{/* Radial glow center */}
			<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] z-[1] rounded-full bg-blue-500/5 blur-3xl pointer-events-none animate-pulse-glow" />

			{/* Particle field */}
			<Particles
				className="absolute inset-0 z-[2] pointer-events-none"
				quantity={60}
				staticity={60}
				ease={70}
			/>

			{/* Navigation */}
			<nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.6 }}
					className="text-zinc-400 text-sm font-display tracking-widest uppercase"
				>
					Portfolio
				</motion.div>

				<motion.ul
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.1 }}
					className="flex items-center gap-8"
				>
					{navigation.map((item) => (
						<li key={item.href}>
							<Link
								href={item.href}
								className="text-sm text-zinc-400 hover:text-white transition-colors duration-200 hover:underline underline-offset-4 decoration-zinc-600"
							>
								{item.name}
							</Link>
						</li>
					))}
				</motion.ul>

				<motion.div
					initial={{ opacity: 0, x: 20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.6, delay: 0.2 }}
					className="flex items-center gap-3"
				>
					<a href="https://github.com" target="_blank" rel="noreferrer"
						className="p-2 text-zinc-500 hover:text-white transition-colors rounded-lg hover:bg-zinc-800/50">
						<Github size={18} />
					</a>
					<a href="https://twitter.com" target="_blank" rel="noreferrer"
						className="p-2 text-zinc-500 hover:text-white transition-colors rounded-lg hover:bg-zinc-800/50">
						<Twitter size={18} />
					</a>
				</motion.div>
			</nav>

			{/* Hero Content */}
			<main className="relative z-10 flex flex-col items-center justify-center flex-1 px-6 text-center min-h-[calc(100vh-80px)]">
				{/* Badge */}
				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.6, delay: 0.2 }}
					className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-700/50 bg-zinc-900/50 backdrop-blur-sm text-xs text-zinc-400"
				>
					<span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
					Open to new opportunities
				</motion.div>

				{/* Glow lines */}
				<div className="hidden w-screen h-px animate-glow md:block animate-fade-left bg-gradient-to-r from-zinc-300/0 via-zinc-300/40 to-zinc-300/0 mb-2" />

				{/* Main Heading */}
				<motion.div
					variants={staggerContainer}
					initial="hidden"
					animate="show"
					className="space-y-2"
				>
					<motion.p
						variants={fadeUp}
						className="text-sm md:text-base text-zinc-500 font-mono tracking-[0.2em] uppercase mb-4"
					>
						Full-Stack Software Engineer
					</motion.p>

					<motion.h1
						variants={fadeUp}
						className="text-6xl sm:text-8xl md:text-[10rem] font-display font-bold tracking-tight leading-none"
					>
						<span className="text-shimmer">Sardor</span>
						<br />
						<span className="text-stroke">Akbarov</span>
					</motion.h1>
				</motion.div>

				<div className="hidden w-screen h-px animate-glow md:block animate-fade-right bg-gradient-to-r from-zinc-300/0 via-zinc-300/40 to-zinc-300/0 mt-2" />

				{/* Tagline */}
				<motion.p
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7, delay: 0.8 }}
					className="mt-8 max-w-xl text-base md:text-lg text-zinc-400 leading-relaxed"
				>
					I build{" "}
					<span className="text-zinc-200 font-medium">scalable systems</span>
					{" "}and{" "}
					<span className="text-zinc-200 font-medium">developer tools</span>
					{" "}that make engineering teams move faster.
				</motion.p>

				{/* Tech stack pills */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7, delay: 1 }}
					className="mt-8 flex flex-wrap justify-center gap-2"
				>
					{techStack.map((tech, i) => (
						<motion.span
							key={tech}
							initial={{ opacity: 0, scale: 0.8 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ delay: 1 + i * 0.05, duration: 0.3 }}
							className="px-3 py-1 text-xs font-mono text-zinc-400 rounded-full border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-sm hover:border-zinc-600/60 hover:text-zinc-300 transition-all duration-200 cursor-default"
						>
							{tech}
						</motion.span>
					))}
				</motion.div>

				{/* CTA Buttons */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7, delay: 1.2 }}
					className="mt-10 flex items-center gap-4 flex-wrap justify-center"
				>
					<Link
						href="/projects"
						className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700/60 hover:border-zinc-500/60 transition-all duration-200 shadow-card"
					>
						View Projects
						<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-200" />
					</Link>
					<Link
						href="/contact"
						className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-zinc-400 hover:text-white rounded-xl border border-zinc-800/60 hover:border-zinc-600/60 bg-transparent hover:bg-zinc-900/50 transition-all duration-200"
					>
						Get in touch
					</Link>
				</motion.div>

				{/* Scroll indicator */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 2 }}
					className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
				>
					<span className="text-xs text-zinc-600 tracking-widest uppercase">Scroll</span>
					<motion.div
						animate={{ y: [0, 8, 0] }}
						transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
						className="w-px h-8 bg-gradient-to-b from-zinc-500 to-transparent"
					/>
				</motion.div>
			</main>

			{/* Feature strip at bottom */}
			<motion.section
				initial={{ opacity: 0, y: 40 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, delay: 1.4 }}
				className="relative z-10 border-t border-zinc-800/50 bg-black/60 backdrop-blur-xl"
			>
				<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-800/50">
					{features.map((feat, i) => (
						<motion.div
							key={feat.title}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 1.6 + i * 0.1, duration: 0.5 }}
							className="flex items-start gap-4 p-6 group hover:bg-zinc-900/30 transition-colors duration-200"
						>
							<div className="p-2 rounded-lg bg-zinc-800/60 text-zinc-400 group-hover:text-zinc-200 group-hover:bg-zinc-700/60 transition-colors duration-200 shrink-0">
								{feat.icon}
							</div>
							<div>
								<h3 className="text-sm font-medium text-zinc-200 mb-1">{feat.title}</h3>
								<p className="text-xs text-zinc-500 leading-relaxed">{feat.desc}</p>
							</div>
						</motion.div>
					))}
				</div>
			</motion.section>
		</div>
	);
}

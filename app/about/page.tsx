"use client";

import { motion, useInView } from "framer-motion";
import { Navigation } from "../components/nav";
import Particles from "../components/particles";
import { useRef } from "react";
import { 
	Code2, Database, Globe, Server, Cpu, GitBranch, 
	Briefcase, GraduationCap, Calendar, MapPin, 
	Star, Layers, Zap, Users
} from "lucide-react";

const skills = [
	{ category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"], icon: <Globe className="w-4 h-4" />, color: "blue" },
	{ category: "Backend", items: ["Node.js", "Go", "Rust", "PostgreSQL", "Redis", "GraphQL"], icon: <Server className="w-4 h-4" />, color: "violet" },
	{ category: "Infrastructure", items: ["AWS", "Kubernetes", "Docker", "Terraform", "Vercel", "Cloudflare"], icon: <Cpu className="w-4 h-4" />, color: "emerald" },
	{ category: "Tools", items: ["Git", "GitHub Actions", "Datadog", "Linear", "Figma", "Arc"], icon: <GitBranch className="w-4 h-4" />, color: "amber" },
];

const timeline = [
	{
		year: "2024",
		role: "Co-founder & CTO",
		company: "Nexus API",
		desc: "Building the infrastructure layer for modern API authentication and rate limiting at scale.",
		current: true,
	},
	{
		year: "2022",
		role: "Senior Engineer",
		company: "Vercel",
		desc: "Contributed to Edge Runtime infrastructure and worked on developer tooling for Next.js.",
		current: false,
	},
	{
		year: "2020",
		role: "Staff Engineer",
		company: "Stripe",
		desc: "Led the team building payment orchestration systems handling millions of transactions daily.",
		current: false,
	},
	{
		year: "2018",
		role: "Software Engineer",
		company: "Cloudflare",
		desc: "Built Workers platform features and contributed to the CDN edge routing systems.",
		current: false,
	},
	{
		year: "2016",
		role: "B.Sc. Computer Science",
		company: "MIT",
		desc: "Graduated with honors, focus on distributed systems and programming language theory.",
		current: false,
		isEducation: true,
	},
];

const stats = [
	{ label: "Years of Experience", value: "8+", icon: <Calendar className="w-4 h-4" /> },
	{ label: "Open Source Projects", value: "40+", icon: <GitBranch className="w-4 h-4" /> },
	{ label: "GitHub Stars", value: "12k+", icon: <Star className="w-4 h-4" /> },
	{ label: "Countries Worked With", value: "15+", icon: <Globe className="w-4 h-4" /> },
];

const colorMap: Record<string, string> = {
	blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
	violet: "text-violet-400 bg-violet-500/10 border-violet-500/20",
	emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
	amber: "text-amber-400 bg-amber-500/10 border-amber-500/20",
};

function AnimatedSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
	const ref = useRef(null);
	const inView = useInView(ref, { once: true, margin: "-80px" });

	return (
		<motion.div
			ref={ref}
			initial={{ opacity: 0, y: 40 }}
			animate={inView ? { opacity: 1, y: 0 } : {}}
			transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
		>
			{children}
		</motion.div>
	);
}

export default function AboutPage() {
	return (
		<div className="relative min-h-screen bg-black">
			{/* Background effects */}
			<div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
			<div className="fixed top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-violet-500/6 to-transparent pointer-events-none blur-3xl" />
			<div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-blue-500/5 to-transparent pointer-events-none blur-3xl" />
			<Particles
				className="fixed inset-0 -z-10"
				quantity={30}
				staticity={80}
				ease={100}
			/>

			<Navigation />

			<div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-24 space-y-24">
				{/* Hero section */}
				<AnimatedSection>
					<div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
						{/* Left: Avatar + quick info */}
						<div className="lg:col-span-2 flex flex-col items-center lg:items-start gap-6">
							{/* Avatar placeholder */}
							<div className="relative">
								<div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-900 border border-zinc-700/50 flex items-center justify-center text-4xl font-display font-bold text-zinc-300">
									SA
								</div>
								{/* Online indicator */}
								<div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 border-2 border-black" />
							</div>

							{/* Quick info */}
							<div className="flex flex-col gap-2 text-sm text-zinc-500">
								<div className="flex items-center gap-2">
									<MapPin className="w-4 h-4" />
									<span>San Francisco, CA</span>
								</div>
								<div className="flex items-center gap-2">
									<Briefcase className="w-4 h-4" />
									<span>Open to opportunities</span>
								</div>
								<div className="flex items-center gap-2">
									<Users className="w-4 h-4" />
									<span>Remote-friendly</span>
								</div>
							</div>

							{/* Stats grid */}
							<div className="grid grid-cols-2 gap-3 w-full">
								{stats.map((stat) => (
									<div
										key={stat.label}
										className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/60 text-center"
									>
										<div className="flex items-center justify-center text-zinc-500 mb-1">
											{stat.icon}
										</div>
										<div className="text-xl font-bold font-display text-zinc-100">{stat.value}</div>
										<div className="text-[10px] text-zinc-600 leading-tight">{stat.label}</div>
									</div>
								))}
							</div>
						</div>

						{/* Right: Bio */}
						<div className="lg:col-span-3 space-y-6">
							<div>
								<p className="text-xs font-mono text-zinc-500 tracking-wider uppercase mb-3">
									About me
								</p>
								<h1 className="text-4xl md:text-5xl font-bold font-display text-white tracking-tight mb-6">
									I build for the{" "}
									<span className="gradient-text-blue">open web</span>
								</h1>
							</div>

							<div className="space-y-4 text-zinc-400 leading-relaxed">
								<p>
									I'm a full-stack engineer with 8+ years of experience building
									products at the intersection of infrastructure, developer experience,
									and user-facing applications.
								</p>
								<p>
									I've worked at companies like Vercel, Stripe, and Cloudflare, and
									co-founded Nexus API — a platform that makes API auth and rate limiting
									a solved problem for engineering teams.
								</p>
								<p>
									When I'm not writing code, you'll find me contributing to open-source,
									writing about distributed systems on my blog, or experimenting with
									3D graphics and creative coding.
								</p>
							</div>

							{/* Philosophy cards */}
							<div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
								{[
									{ icon: <Zap className="w-4 h-4" />, label: "Performance-first", color: "text-amber-400" },
									{ icon: <Layers className="w-4 h-4" />, label: "Systems thinking", color: "text-blue-400" },
									{ icon: <Code2 className="w-4 h-4" />, label: "Open source", color: "text-emerald-400" },
								].map((item) => (
									<div
										key={item.label}
										className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800/60 text-sm"
									>
										<span className={item.color}>{item.icon}</span>
										<span className="text-zinc-300 text-xs font-medium">{item.label}</span>
									</div>
								))}
							</div>
						</div>
					</div>
				</AnimatedSection>

				{/* Skills section */}
				<AnimatedSection delay={0.1}>
					<div>
						<div className="flex items-center gap-3 mb-8">
							<Code2 className="w-5 h-5 text-zinc-500" />
							<h2 className="text-2xl font-bold font-display text-white">
								Skills & Technologies
							</h2>
							<div className="flex-1 h-px bg-zinc-800" />
						</div>

						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
							{skills.map((skillGroup) => (
								<div
									key={skillGroup.category}
									className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 hover:border-zinc-700/60 transition-colors duration-200"
								>
									<div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-lg text-xs font-medium mb-4 border ${colorMap[skillGroup.color]}`}>
										{skillGroup.icon}
										{skillGroup.category}
									</div>
									<ul className="space-y-2">
										{skillGroup.items.map((skill) => (
											<li
												key={skill}
												className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors cursor-default flex items-center gap-2"
											>
												<span className="w-1 h-1 rounded-full bg-zinc-700" />
												{skill}
											</li>
										))}
									</ul>
								</div>
							))}
						</div>
					</div>
				</AnimatedSection>

				{/* Timeline section */}
				<AnimatedSection delay={0.1}>
					<div>
						<div className="flex items-center gap-3 mb-8">
							<Briefcase className="w-5 h-5 text-zinc-500" />
							<h2 className="text-2xl font-bold font-display text-white">
								Experience
							</h2>
							<div className="flex-1 h-px bg-zinc-800" />
						</div>

						<div className="relative">
							{/* Timeline line */}
							<div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-zinc-600 via-zinc-700 to-transparent" />

							<div className="space-y-8">
								{timeline.map((item, i) => (
									<motion.div
										key={i}
										initial={{ opacity: 0, x: -20 }}
										whileInView={{ opacity: 1, x: 0 }}
										viewport={{ once: true }}
										transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
										className="relative pl-8"
									>
										{/* Dot */}
										<div className={`absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 transition-colors ${
											item.current
												? "bg-blue-400 border-blue-400 shadow-glow-sm"
												: item.isEducation
												? "bg-zinc-600 border-zinc-600"
												: "bg-zinc-800 border-zinc-600"
										}`} />

										<div className="flex items-start justify-between gap-4 flex-wrap">
											<div className="flex-1">
												<div className="flex items-center gap-2 flex-wrap mb-1">
													<h3 className="text-base font-semibold text-zinc-100">
														{item.role}
													</h3>
													{item.current && (
														<span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono">
															Current
														</span>
													)}
												</div>
												<div className="flex items-center gap-2 mb-2">
													{item.isEducation ? (
														<GraduationCap className="w-3.5 h-3.5 text-zinc-600" />
													) : (
														<Briefcase className="w-3.5 h-3.5 text-zinc-600" />
													)}
													<span className="text-sm text-zinc-500 font-medium">
														{item.company}
													</span>
												</div>
												<p className="text-sm text-zinc-600 leading-relaxed">
													{item.desc}
												</p>
											</div>
											<span className="text-xs font-mono text-zinc-600 shrink-0 pt-1">
												{item.year}
											</span>
										</div>
									</motion.div>
								))}
							</div>
						</div>
					</div>
				</AnimatedSection>
			</div>
		</div>
	);
}

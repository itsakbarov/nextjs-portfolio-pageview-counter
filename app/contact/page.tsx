"use client";
import { Github, Mail, Twitter, Linkedin, ArrowUpRight, MessageSquare } from "lucide-react";
import Link from "next/link";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { motion } from "framer-motion";
import Particles from "../components/particles";

const socials = [
	{
		icon: <Twitter size={22} />,
		href: "https://twitter.com/sardorakbarov",
		label: "Twitter",
		handle: "@sardorakbarov",
		description: "Follow for thoughts on tech, open-source, and engineering culture.",
		color: "from-sky-500/10 to-blue-600/5",
		accent: "text-sky-400",
		border: "hover:border-sky-500/30",
	},
	{
		icon: <Mail size={22} />,
		href: "mailto:sardor@sardorakbarov.dev",
		label: "Email",
		handle: "sardor@sardorakbarov.dev",
		description: "Best for opportunities, collaborations, and consulting inquiries.",
		color: "from-violet-500/10 to-purple-600/5",
		accent: "text-violet-400",
		border: "hover:border-violet-500/30",
	},
	{
		icon: <Github size={22} />,
		href: "https://github.com/sardorakbarov",
		label: "GitHub",
		handle: "sardorakbarov",
		description: "Browse open-source projects, contributions, and experiments.",
		color: "from-zinc-500/10 to-zinc-700/5",
		accent: "text-zinc-300",
		border: "hover:border-zinc-500/30",
	},
	{
		icon: <Linkedin size={22} />,
		href: "https://linkedin.com/in/sardorakbarov",
		label: "LinkedIn",
		handle: "Sardor Akbarov",
		description: "Professional background, experience, and career updates.",
		color: "from-blue-600/10 to-blue-800/5",
		accent: "text-blue-400",
		border: "hover:border-blue-500/30",
	},
];

const containerVariants = {
	hidden: { opacity: 0 },
	show: {
		opacity: 1,
		transition: { staggerChildren: 0.1, delayChildren: 0.2 },
	},
};

const cardVariants = {
	hidden: { opacity: 0, y: 30 },
	show: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
	},
};

export default function ContactPage() {
	return (
		<div className="relative min-h-screen bg-black">
			{/* Background effects */}
			<div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
			<div className="fixed top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-b from-violet-500/5 to-transparent pointer-events-none blur-3xl" />
			<Particles
				className="fixed inset-0 -z-10"
				quantity={30}
				staticity={80}
				ease={100}
			/>

			<Navigation />

			<div className="relative z-10 container max-w-5xl mx-auto px-6 pt-32 pb-24">
				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
					className="text-center mb-16"
				>
					<div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-zinc-800 bg-zinc-900/50 text-xs text-zinc-500 font-mono">
						<MessageSquare className="w-3 h-3" />
						Let's talk
					</div>
					<h1 className="text-5xl md:text-6xl font-bold font-display tracking-tight text-white mb-5">
						Get in{" "}
						<span className="gradient-text-blue">Touch</span>
					</h1>
					<p className="text-base text-zinc-400 max-w-lg mx-auto leading-relaxed">
						Whether you have a project in mind, want to collaborate, or just
						want to say hi — I'd love to hear from you.
					</p>
				</motion.div>

				{/* Social cards grid */}
				<motion.div
					variants={containerVariants}
					initial="hidden"
					animate="show"
					className="grid grid-cols-1 sm:grid-cols-2 gap-4"
				>
					{socials.map((s) => (
						<motion.div key={s.label} variants={cardVariants}>
							<Card>
								<Link
									href={s.href}
									target="_blank"
									className={`relative flex flex-col p-6 md:p-8 gap-4 group overflow-hidden transition-all duration-300 ${s.border}`}
								>
									{/* Gradient bg on hover */}
									<div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

									{/* Icon row */}
									<div className="relative flex items-center justify-between">
										<div className={`p-2.5 rounded-xl bg-zinc-800/60 ${s.accent} group-hover:bg-zinc-700/60 transition-colors duration-200`}>
											{s.icon}
										</div>
										<ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
									</div>

									{/* Text */}
									<div className="relative">
										<p className={`text-lg font-semibold ${s.accent} font-display mb-1`}>
											{s.handle}
										</p>
										<p className="text-xs text-zinc-500 mb-3 font-mono">
											{s.label}
										</p>
										<p className="text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors duration-200 leading-relaxed">
											{s.description}
										</p>
									</div>
								</Link>
							</Card>
						</motion.div>
					))}
				</motion.div>

				{/* Additional CTA */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.7, duration: 0.6 }}
					className="mt-16 text-center"
				>
					<div className="inline-block p-px rounded-2xl bg-gradient-to-r from-zinc-700 via-zinc-500 to-zinc-700">
						<div className="bg-zinc-900/90 rounded-2xl px-8 py-6">
							<h3 className="text-base font-semibold text-zinc-200 mb-2">
								Prefer a direct conversation?
							</h3>
							<p className="text-sm text-zinc-500 mb-4">
								Book a 30-minute call to discuss your project or idea.
							</p>
							<a
								href="mailto:sardor@sardorakbarov.dev"
								className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white rounded-xl bg-zinc-700 hover:bg-zinc-600 transition-colors duration-200"
							>
								<Mail className="w-4 h-4" />
								Send an email
							</a>
						</div>
					</div>
				</motion.div>
			</div>
		</div>
	);
}

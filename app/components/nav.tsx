"use client";
import { ArrowLeft, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
	{ href: "/", label: "Home" },
	{ href: "/projects", label: "Projects" },
	{ href: "/about", label: "About" },
	{ href: "/contact", label: "Contact" },
];

export const Navigation: React.FC = () => {
	const ref = useRef<HTMLElement>(null);
	const [isIntersecting, setIntersecting] = useState(true);
	const [menuOpen, setMenuOpen] = useState(false);
	const pathname = usePathname();

	useEffect(() => {
		if (!ref.current) return;
		const observer = new IntersectionObserver(([entry]) =>
			setIntersecting(entry.isIntersecting),
		);
		observer.observe(ref.current);
		return () => observer.disconnect();
	}, []);

	// Close menu on route change
	useEffect(() => {
		setMenuOpen(false);
	}, [pathname]);

	const isActive = (href: string) => pathname === href;

	return (
		<>
			<header ref={ref}>
				<motion.div
					initial={{ y: -20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
					className={`fixed inset-x-0 top-0 z-50 duration-300 border-b ${
						isIntersecting
							? "bg-transparent border-transparent"
							: "bg-black/80 backdrop-blur-xl border-zinc-800/50"
					}`}
				>
					<div className="container flex items-center justify-between p-5 mx-auto max-w-7xl">
						{/* Logo / Back */}
						<Link
							href="/"
							className="group flex items-center gap-2 text-zinc-400 hover:text-white transition-colors duration-200"
						>
							<ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 duration-200" />
							<span className="text-sm font-medium font-display tracking-wide">
								Sardor Akbarov
							</span>
						</Link>

						{/* Desktop Nav */}
						<nav className="hidden md:flex items-center gap-1">
							{navLinks.map((link) => (
								<Link
									key={link.href}
									href={link.href}
									className={`relative px-4 py-2 text-sm rounded-lg transition-all duration-200 ${
										isActive(link.href)
											? "text-white"
											: "text-zinc-400 hover:text-zinc-100"
									}`}
								>
									{isActive(link.href) && (
										<motion.span
											layoutId="activeNav"
											className="absolute inset-0 rounded-lg bg-zinc-800/60 border border-zinc-700/50"
											transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
										/>
									)}
									<span className="relative z-10">{link.label}</span>
								</Link>
							))}
						</nav>

						{/* CTA Button */}
						<div className="hidden md:flex items-center gap-3">
							<Link
								href="/contact"
								className="px-4 py-2 text-sm font-medium text-white rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700/50 hover:border-zinc-500/50 transition-all duration-200"
							>
								Get in touch
							</Link>
						</div>

						{/* Mobile Menu Button */}
						<button
							onClick={() => setMenuOpen(!menuOpen)}
							className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
							aria-label="Toggle menu"
						>
							{menuOpen ? <X size={20} /> : <Menu size={20} />}
						</button>
					</div>
				</motion.div>
			</header>

			{/* Mobile Menu */}
			<AnimatePresence>
				{menuOpen && (
					<motion.div
						initial={{ opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
						transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
						className="fixed inset-x-0 top-[69px] z-40 bg-black/95 backdrop-blur-xl border-b border-zinc-800/50 md:hidden"
					>
						<nav className="container mx-auto px-5 py-4 flex flex-col gap-1">
							{navLinks.map((link, i) => (
								<motion.div
									key={link.href}
									initial={{ opacity: 0, x: -10 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: i * 0.05, duration: 0.25 }}
								>
									<Link
										href={link.href}
										className={`block px-4 py-3 text-sm rounded-lg transition-colors duration-150 ${
											isActive(link.href)
												? "text-white bg-zinc-800/60"
												: "text-zinc-400 hover:text-white hover:bg-zinc-800/40"
										}`}
									>
										{link.label}
									</Link>
								</motion.div>
							))}
						</nav>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
};

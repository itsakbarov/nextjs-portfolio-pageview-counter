const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./app/**/*.{js,ts,jsx,tsx}",
		"./mdx-components.tsx",
		"content/**/*.mdx",
	],

	theme: {
		extend: {
			colors: {
				// Vercel-inspired palette
				vercel: {
					pink: "#FF0080",
					blue: "#0070F3",
					cyan: "#50E3C2",
					violet: "#7928CA",
					orange: "#F5A623",
					yellow: "#F7B731",
				},
			},
			typography: {
				DEFAULT: {
					css: {
						color: "#a1a1aa",
						"code::before": {
							content: '""',
						},
						"code::after": {
							content: '""',
						},
						"h1, h2, h3, h4": {
							color: "#fafafa",
							fontWeight: "700",
						},
						a: {
							color: "#60a5fa",
							"&:hover": {
								color: "#93c5fd",
							},
						},
						strong: {
							color: "#e4e4e7",
						},
						blockquote: {
							borderLeftColor: "#3f3f46",
							color: "#71717a",
						},
						code: {
							color: "#e4e4e7",
							backgroundColor: "#18181b",
							padding: "0.2em 0.4em",
							borderRadius: "0.25rem",
							fontSize: "0.875em",
						},
						pre: {
							backgroundColor: "#0a0a0a",
							border: "1px solid #27272a",
						},
						hr: {
							borderColor: "#27272a",
						},
					},
				},
				quoteless: {
					css: {
						"blockquote p:first-of-type::before": { content: "none" },
						"blockquote p:first-of-type::after": { content: "none" },
					},
				},
			},
			fontFamily: {
				sans: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
				display: ["var(--font-calsans)"],
				mono: ["var(--font-mono)", ...defaultTheme.fontFamily.mono],
			},
			backgroundImage: {
				"gradient-radial":
					"radial-gradient(50% 50% at 50% 50%, var(--tw-gradient-stops))",
				"gradient-conic":
					"conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
				"vercel-gradient":
					"linear-gradient(135deg, #0070F3, #7928CA, #FF0080)",
				"hero-gradient":
					"radial-gradient(ellipse at 50% 0%, rgba(96, 165, 250, 0.12) 0%, transparent 60%)",
				"card-gradient":
					"linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
			},
			animation: {
				// Original animations
				"fade-in": "fade-in 3s ease-in-out forwards",
				"title": "title 3s ease-out forwards",
				"fade-left": "fade-left 3s ease-in-out forwards",
				"fade-right": "fade-right 3s ease-in-out forwards",
				// New animations
				"slide-up": "slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
				"slide-down": "slide-down 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
				"scale-in": "scale-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
				"glow-pulse": "glow-pulse 2s ease-in-out infinite",
				"border-flow": "border-flow 4s linear infinite",
				"gradient-x": "gradient-x 6s ease infinite",
				"spin-slow": "spin 8s linear infinite",
				"float": "float 6s ease-in-out infinite",
				"shimmer": "shimmer 2s linear infinite",
			},
			keyframes: {
				"fade-in": {
					"0%": { opacity: "0%" },
					"75%": { opacity: "0%" },
					"100%": { opacity: "100%" },
				},
				"fade-left": {
					"0%": { transform: "translateX(100%)", opacity: "0%" },
					"30%": { transform: "translateX(0%)", opacity: "100%" },
					"100%": { opacity: "0%" },
				},
				"fade-right": {
					"0%": { transform: "translateX(-100%)", opacity: "0%" },
					"30%": { transform: "translateX(0%)", opacity: "100%" },
					"100%": { opacity: "0%" },
				},
				title: {
					"0%": { "line-height": "0%", "letter-spacing": "0.25em", opacity: "0" },
					"25%": { "line-height": "0%", opacity: "0%" },
					"80%": { opacity: "100%" },
					"100%": { "line-height": "100%", opacity: "100%" },
				},
				"slide-up": {
					"0%": { transform: "translateY(30px)", opacity: "0" },
					"100%": { transform: "translateY(0)", opacity: "1" },
				},
				"slide-down": {
					"0%": { transform: "translateY(-30px)", opacity: "0" },
					"100%": { transform: "translateY(0)", opacity: "1" },
				},
				"scale-in": {
					"0%": { transform: "scale(0.9)", opacity: "0" },
					"100%": { transform: "scale(1)", opacity: "1" },
				},
				"glow-pulse": {
					"0%, 100%": { opacity: "0.6", transform: "scale(1)" },
					"50%": { opacity: "1", transform: "scale(1.05)" },
				},
				"border-flow": {
					"0%, 100%": { backgroundPosition: "0% 50%" },
					"50%": { backgroundPosition: "100% 50%" },
				},
				"gradient-x": {
					"0%, 100%": { backgroundPosition: "0% 50%" },
					"50%": { backgroundPosition: "100% 50%" },
				},
				float: {
					"0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
					"33%": { transform: "translateY(-12px) rotate(1deg)" },
					"66%": { transform: "translateY(-6px) rotate(-1deg)" },
				},
				shimmer: {
					"0%": { backgroundPosition: "-200% 0" },
					"100%": { backgroundPosition: "200% 0" },
				},
			},
			boxShadow: {
				"glow-sm": "0 0 15px rgba(96, 165, 250, 0.15)",
				"glow-md": "0 0 30px rgba(96, 165, 250, 0.25)",
				"glow-lg": "0 0 60px rgba(96, 165, 250, 0.3)",
				"glow-violet": "0 0 30px rgba(139, 92, 246, 0.25)",
				"glow-pink": "0 0 30px rgba(236, 72, 153, 0.25)",
				"inner-glow": "inset 0 1px 0 rgba(255,255,255,0.1)",
				card: "0 1px 0 rgba(255,255,255,0.05), 0 4px 16px rgba(0,0,0,0.4)",
			},
			transitionTimingFunction: {
				"in-expo": "cubic-bezier(0.95, 0.05, 0.795, 0.035)",
				"out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
				spring: "cubic-bezier(0.16, 1, 0.3, 1)",
			},
		},
	},
	plugins: [
		require("@tailwindcss/typography"),
		require("tailwindcss-debug-screens"),
	],
};

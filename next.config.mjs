import { withContentlayer } from "next-contentlayer";

/** @type {import('next').NextConfig} */
const nextConfig = {
	pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
	output: "standalone",
	experimental: {
		mdxRs: true,
	},
	// Transpile Three.js packages for Next.js
	transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],

	/**
	 * Defence-in-depth CORS + security headers for all API routes.
	 *
	 * Individual route handlers also set CORS headers so that Edge Runtime
	 * responses (which bypass this middleware layer) are covered too.
	 */
	async headers() {
		return [
			{
				source: "/api/:path*",
				headers: [
					// Restrict cross-origin requests to the production domain only.
					// Individual handlers further validate the Origin header and use
					// per-response Vary so CDNs cache correctly per-origin.
					{
						key: "Access-Control-Allow-Origin",
						value: "https://sardorakbarov.dev",
					},
					{ key: "Access-Control-Allow-Methods", value: "POST, OPTIONS" },
					{ key: "Access-Control-Allow-Headers", value: "Content-Type" },
					// Prevent API responses from being framed.
					{ key: "X-Frame-Options", value: "DENY" },
					// Block MIME-type sniffing.
					{ key: "X-Content-Type-Options", value: "nosniff" },
					// Disallow referrer leakage from API endpoints.
					{ key: "Referrer-Policy", value: "no-referrer" },
				],
			},
		];
	},
};

export default withContentlayer(nextConfig);

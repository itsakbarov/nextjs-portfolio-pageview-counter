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
};

export default withContentlayer(nextConfig);

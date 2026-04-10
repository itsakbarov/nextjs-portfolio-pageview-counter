import { Redis } from "@upstash/redis";
import { NextRequest, NextResponse } from "next/server";

const redis = Redis.fromEnv();
export const config = {
	runtime: "edge",
};

/**
 * Allowed origin for CORS — restrict to the production domain and localhost
 * for development. Requests from any other origin are rejected.
 */
const ALLOWED_ORIGINS = [
	"https://sardorakbarov.dev",
	"http://localhost:3000",
	"http://localhost:3001",
];

function corsHeaders(origin: string | null): Record<string, string> {
	const allowed =
		origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
	return {
		"Access-Control-Allow-Origin": allowed,
		"Access-Control-Allow-Methods": "POST, OPTIONS",
		"Access-Control-Allow-Headers": "Content-Type",
		"Access-Control-Max-Age": "86400",
		Vary: "Origin",
	};
}

export default async function incr(req: NextRequest): Promise<NextResponse> {
	const origin = req.headers.get("origin");
	const cors = corsHeaders(origin);

	// Handle CORS pre-flight
	if (req.method === "OPTIONS") {
		return new NextResponse(null, { status: 204, headers: cors });
	}

	if (req.method !== "POST") {
		return new NextResponse("use POST", { status: 405, headers: cors });
	}
	if (req.headers.get("Content-Type") !== "application/json") {
		return new NextResponse("must be json", { status: 400, headers: cors });
	}

	const body = await req.json();
	let slug: string | undefined = undefined;
	if ("slug" in body) {
		slug = body.slug;
	}
	if (!slug) {
		return new NextResponse("Slug not found", { status: 400, headers: cors });
	}
	const ip = req.ip;
	if (ip) {
		// Hash the IP in order to not store it directly in your db.
		const buf = await crypto.subtle.digest(
			"SHA-256",
			new TextEncoder().encode(ip),
		);
		const hash = Array.from(new Uint8Array(buf))
			.map((b) => b.toString(16).padStart(2, "0"))
			.join("");

		// deduplicate the ip for each slug
		const isNew = await redis.set(["deduplicate", hash, slug].join(":"), true, {
			nx: true,
			ex: 24 * 60 * 60,
		});
		if (!isNew) {
			return new NextResponse(null, { status: 202, headers: cors });
		}
	}
	await redis.incr(["pageviews", "projects", slug].join(":"));
	return new NextResponse(null, { status: 202, headers: cors });
}

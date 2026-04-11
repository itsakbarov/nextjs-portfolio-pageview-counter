import { NextRequest, NextResponse } from "next/server";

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

/**
 * Server-side proxy for Beam Analytics.
 *
 * The actual BEAM_TOKEN never leaves the server. Clients POST a JSON body with
 * { pathname, referrer, duration, unique } and this handler forwards a
 * correctly-formed request to the Beam ingest endpoint, injecting the token
 * from the private server-side environment variable.
 */
export default async function beam(req: NextRequest): Promise<NextResponse> {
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

	const token = process.env.BEAM_TOKEN;
	if (!token) {
		// Silently succeed — analytics is non-critical; don't surface config
		// errors to clients.
		return new NextResponse(null, { status: 202, headers: cors });
	}

	let body: Record<string, unknown>;
	try {
		body = await req.json();
	} catch {
		return new NextResponse("invalid json", { status: 400, headers: cors });
	}

	// Forward only the fields Beam expects — never re-expose internal data.
	const payload: Record<string, unknown> = {
		token,
	};
	if (typeof body.pathname === "string") payload.pathname = body.pathname;
	if (typeof body.referrer === "string") payload.referrer = body.referrer;
	if (typeof body.duration === "number") payload.duration = body.duration;
	if (typeof body.unique === "boolean") payload.unique = body.unique;

	try {
		await fetch("https://beamanalytics.b-cdn.net/beam", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
		});
	} catch {
		// Non-critical — swallow upstream errors so page load is unaffected.
	}

	return new NextResponse(null, { status: 202, headers: cors });
}

"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Privacy-preserving, token-safe analytics component.
 *
 * Instead of embedding NEXT_PUBLIC_BEAM_TOKEN in the page HTML (where it is
 * visible to anyone who views the page source), this component POSTs page-view
 * data to our own server-side proxy at /api/beam.  The proxy injects the
 * secret BEAM_TOKEN server-side before forwarding the event to Beam Analytics,
 * so the token is never sent to the client at all.
 */
export function Analytics() {
	const pathname = usePathname();
	// Track when the current page was entered so we can report dwell time.
	const enteredAt = useRef<number>(Date.now());
	// Keep a ref to the previous pathname so we can detect real navigations.
	const prevPathname = useRef<string | null>(null);

	useEffect(() => {
		// Skip during server-side render (safety guard — this is a client component
		// but the guard keeps the logic self-contained).
		if (typeof window === "undefined") return;

		const isNewPage = prevPathname.current !== pathname;
		if (!isNewPage) return;

		// Capture the duration spent on the *previous* page before resetting the
		// timer for the new one.
		const duration =
			prevPathname.current !== null
				? Math.round((Date.now() - enteredAt.current) / 1000)
				: 0;

		prevPathname.current = pathname;
		enteredAt.current = Date.now();

		const payload: Record<string, unknown> = {
			pathname,
			referrer: document.referrer ?? "",
			duration,
			unique: duration === 0, // first visit on this session has no prior duration
		};

		// Fire-and-forget — analytics is non-critical.
		fetch("/api/beam", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
			// Use keepalive so the request survives page unload.
			keepalive: true,
		}).catch(() => {
			// Swallow errors silently — analytics must never break the page.
		});
	}, [pathname]);

	// No DOM output needed — all work is done via fetch.
	return null;
}

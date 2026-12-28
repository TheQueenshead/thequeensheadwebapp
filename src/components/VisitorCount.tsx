"use client";

import { Analytics, type BeforeSend } from "@vercel/analytics/next";
import { mayCount, useMayCount } from "@/lib/consent";

// Checked again for every page, in case they've changed their mind since.
// Anything after the "?" is dropped: we only want to know which page it was.
const tidy: BeforeSend = (event) => (mayCount() ? { ...event, url: event.url.split(/[?#]/)[0] } : null);

/**
 * Counts visits with Vercel Web Analytics, for people who said yes.
 * See the numbers in Vercel → the project → Analytics. It has to be
 * switched on there once, followed by a new deployment.
 */
export default function VisitorCount() {
  return useMayCount() ? <Analytics beforeSend={tidy} /> : null;
}

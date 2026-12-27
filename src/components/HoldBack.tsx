"use client";

import { allowOnce, useAllowed } from "@/lib/consent";

/**
 * Keeps a map or another website from loading until the visitor has
 * accepted cookies, or has asked to see this one. The parent needs
 * tabIndex={-1} and data-embed so keyboard focus has somewhere to go.
 */
export default function HoldBack({
  host,
  who,
  label,
  children,
}: {
  host: string;
  who: string;
  label: string;
  children: React.ReactNode;
}) {
  if (useAllowed(host)) return children;
  return (
    <div className="held">
      <button
        type="button"
        className="btn btn-primary"
        onClick={(e) => {
          e.currentTarget.closest<HTMLElement>("[data-embed]")?.focus({ preventScroll: true });
          allowOnce(host);
        }}
      >
        {label}
      </button>
      <p>{who} may set cookies when it opens.</p>
    </div>
  );
}

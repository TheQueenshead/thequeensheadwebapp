"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { choose, reopenChoices, useChoice, useReopened, type Choice } from "@/lib/consent";

/**
 * Asks once, then stays away for six months. Accept and Reject are the same
 * size and colour on purpose: UK rules say saying no must be as easy as yes.
 */
export default function CookieBanner() {
  const choice = useChoice();
  const reopened = useReopened();
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reopened) box.current?.focus({ preventScroll: true });
  }, [reopened]);

  const open = choice === "none" || Boolean(reopened);
  useEffect(() => {
    if (!open || !box.current) return;
    const page = document.documentElement.style;
    const size = new ResizeObserver(([e]) => page.setProperty("--ck", `${e.borderBoxSize[0].blockSize}px`));
    size.observe(box.current);
    return () => {
      size.disconnect();
      page.removeProperty("--ck");
    };
  }, [open]);

  if (!open) return null;

  const answer = (value: Choice) => {
    choose(value);
    reopened?.focus({ preventScroll: true });
  };

  return (
    <section ref={box} tabIndex={-1} className="ck" aria-labelledby="ck-title">
      <div className="ck-in">
        <div className="ck-text">
          <h2 id="ck-title">Cookies</h2>
          <p>
            Our maps and local guide show pages from Google and other websites, which may set cookies
            and track how you use them. We only load them if you accept.{" "}
            <Link href="/cookies">Cookie policy</Link>
          </p>
          {choice !== "none" && <p className="ck-now">You {choice} cookies last time.</p>}
        </div>
        <div className="ck-buttons">
          <button type="button" className="btn btn-gold" onClick={() => answer("rejected")}>Reject</button>
          <button type="button" className="btn btn-gold" onClick={() => answer("accepted")}>Accept</button>
        </div>
      </div>
    </section>
  );
}

/** Reopens the banner, so people can change their mind */
export function CookieChoices({ className = "" }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={(e) => reopenChoices(e.currentTarget)}>
      Cookie choices
    </button>
  );
}

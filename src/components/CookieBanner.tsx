"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { choose, reopenChoices, useReopened, useSaved, type Choices } from "@/lib/consent";

/**
 * Asks once, then stays away for six months. Accept and Reject are the same
 * size and colour on purpose: UK rules say saying no must be as easy as yes.
 */
export default function CookieBanner() {
  const saved = useSaved();
  const reopened = useReopened();
  const box = useRef<HTMLElement>(null);
  const [choosing, setChoosing] = useState(false);

  useEffect(() => {
    if (reopened) box.current?.focus({ preventScroll: true });
  }, [reopened]);
  useEffect(() => {
    if (choosing) box.current?.querySelector("input")?.focus({ preventScroll: true });
  }, [choosing]);

  const open = saved === "unanswered" || Boolean(reopened);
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

  const answer = (choices: Choices) => {
    choose(choices);
    setChoosing(false);
    reopened?.focus({ preventScroll: true });
  };
  const ticked = saved.split(".");

  return (
    <section ref={box} tabIndex={-1} className="ck" aria-labelledby="ck-title">
      <form
        className="ck-in"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          answer({ visits: data.has("visits"), embeds: data.has("embeds") });
        }}
      >
        <div>
          <h2 id="ck-title">Cookies</h2>
          <p>
            Can we count your visit, and show Google Maps and other local websites inside ours? Those
            may set their own cookies. We won&rsquo;t do either unless you accept.{" "}
            <Link href="/cookies">Cookie policy</Link>
          </p>
          {choosing && (
            <fieldset className="ck-pick">
              <legend className="sr-only">What are you happy with?</legend>
              <label>
                <input type="checkbox" name="visits" defaultChecked={ticked.includes("visits")} />
                Count my visit
              </label>
              <label>
                <input type="checkbox" name="embeds" defaultChecked={ticked.includes("embeds")} />
                Show maps and other websites
              </label>
            </fieldset>
          )}
        </div>
        <div className="ck-buttons">
          {choosing ? (
            <button type="submit" className="btn btn-gold ck-wide">Save my choices</button>
          ) : (
            <>
              <button type="button" className="btn btn-gold" onClick={() => answer({ visits: false, embeds: false })}>Reject</button>
              <button type="button" className="btn btn-gold" onClick={() => answer({ visits: true, embeds: true })}>Accept</button>
              <button type="button" className="ck-wide ck-choose" onClick={() => setChoosing(true)}>Let me choose</button>
            </>
          )}
        </div>
      </form>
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

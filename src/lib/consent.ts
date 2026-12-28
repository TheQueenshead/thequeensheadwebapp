"use client";

import { useSyncExternalStore } from "react";

/**
 * COOKIE CHOICE
 * ------------------------------------------------------------------
 * Two things wait for the visitor's yes: counting visits, and loading
 * pages from other companies (Google Maps, the websites in the local
 * guide). The only cookie of our own is the one below, which remembers
 * the answer.
 *
 * Adding adverts, or anything else that watches visitors? Give it its own
 * choice here, list it on /cookies, and change the number in NAME so
 * everyone is asked again.
 */
const NAME = "qh-cookies-2";
const SIX_MONTHS = 60 * 60 * 24 * 182;

export type Choices = { visits: boolean; embeds: boolean };

const listeners = new Set<() => void>();
const allowedOnce = new Set<string>(); // "show it anyway" clicks, forgotten when the page reloads
let reopened: HTMLElement | null = null; // the "Cookie choices" button someone pressed

const changed = () => listeners.forEach((l) => l());

function subscribe(listener: () => void) {
  listeners.add(listener);
  // The answer may have been given in another tab
  document.addEventListener("visibilitychange", listener);
  return () => {
    listeners.delete(listener);
    document.removeEventListener("visibilitychange", listener);
  };
}

/** The cookie holds "visits", "embeds", "visits.embeds" or "nothing" */
function saved() {
  return document.cookie.match(new RegExp(`(?:^|; )${NAME}=([a-z.]+)`))?.[1] ?? "unanswered";
}

const said = (what: keyof Choices) => saved().split(".").includes(what);

export function choose({ visits, embeds }: Choices) {
  const value = [visits && "visits", embeds && "embeds"].filter(Boolean).join(".") || "nothing";
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${NAME}=${value}; Max-Age=${SIX_MONTHS}; Path=/; SameSite=Lax${secure}`;
  if (!embeds) allowedOnce.clear();
  reopened = null;
  changed();
}

export function reopenChoices(button: HTMLElement) {
  reopened = button;
  changed();
}

/** Let one company through until the page is reloaded, e.g. "Show the map" */
export function allowOnce(host: string) {
  allowedOnce.add(host);
  changed();
}

/** The saved answer, "unanswered", or "loading" until the browser has been checked */
export const useSaved = () => useSyncExternalStore(subscribe, saved, () => "loading");

/** The button that reopened the banner, so focus can go back to it */
export const useReopened = () => useSyncExternalStore(subscribe, () => reopened, () => null);

/** May we load something from this company now? */
export const useAllowed = (host: string) =>
  useSyncExternalStore(subscribe, () => said("embeds") || allowedOnce.has(host), () => false);

/** May we count this visit? */
export const mayCount = () => said("visits");
export const useMayCount = () => useSyncExternalStore(subscribe, mayCount, () => false);

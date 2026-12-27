"use client";

import { useSyncExternalStore } from "react";

/**
 * COOKIE CHOICE
 * ------------------------------------------------------------------
 * Nothing from another company (Google Maps, the websites in the local
 * guide) loads until the visitor accepts. The only cookie of our own is
 * the one below, which remembers the answer.
 *
 * Adding visitor statistics, adverts or any new embed? Load it only when
 * useAllowed() is true, list it on /cookies, and change the number in
 * NAME so everyone is asked again.
 */
const NAME = "qh-cookies-1";
const SIX_MONTHS = 60 * 60 * 24 * 182;

export type Choice = "accepted" | "rejected";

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

function choice(): Choice | "none" {
  const value = document.cookie.match(new RegExp(`(?:^|; )${NAME}=(accepted|rejected)`))?.[1];
  return (value as Choice | undefined) ?? "none";
}

export function choose(value: Choice) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${NAME}=${value}; Max-Age=${SIX_MONTHS}; Path=/; SameSite=Lax${secure}`;
  if (value === "rejected") allowedOnce.clear();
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

/** The saved answer, or "loading" until the browser has been checked */
export const useChoice = () => useSyncExternalStore(subscribe, choice, () => "loading" as const);

/** The button that reopened the banner, so focus can go back to it */
export const useReopened = () => useSyncExternalStore(subscribe, () => reopened, () => null);

/** May we load something from this company now? */
export const useAllowed = (host: string) =>
  useSyncExternalStore(subscribe, () => choice() === "accepted" || allowedOnce.has(host), () => false);

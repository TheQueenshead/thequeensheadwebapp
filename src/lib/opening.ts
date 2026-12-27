import { site } from "@/data/site";

/**
 * Opening hours, worked out in UK time. The normal week comes from
 * site.hours; anything in site.specialHours wins over it.
 */
export type Day = {
  date: string; // YYYY-MM-DD
  weekday: string;
  name?: string; // "New Year’s Eve"
  open?: string; // "18:00"; missing = not open to the public
  close?: string; // "19:00"; missing on an open day = no fixed closing time
  special: boolean;
};

const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const isClock = (t?: string) => Boolean(t && /^\d\d:\d\d$/.test(t));

export function londonNow(now = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/London",
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(now).map((x) => [x.type, x.value]),
  );
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}

export function addDays(date: string, n: number) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function dayFor(date: string): Day {
  const weekday = WEEK[new Date(`${date}T12:00:00Z`).getUTCDay()];
  const special = site.specialHours.find((s) => s.date === date);
  if (special) return { ...special, weekday, special: true };
  const usual = site.hours.find((h) => h.day === weekday);
  return {
    date,
    weekday,
    open: isClock(usual?.open) ? usual!.open : undefined,
    close: isClock(usual?.close) ? usual!.close : undefined,
    special: false,
  };
}

/** "18:00" → "6pm", "11:30" → "11.30am" */
export function clock(t: string) {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}${m ? `.${String(m).padStart(2, "0")}` : ""}${h < 12 ? "am" : "pm"}`;
}

export const hoursText = (d: Day) =>
  !d.open ? "Closed" : d.close ? `${clock(d.open)} to ${clock(d.close)}` : `${clock(d.open)} till late`;

/** One line for the front of the site: are we open, and if not, when next? */
export function status(now = new Date()): { open: boolean; title: string; detail: string } {
  const { date, time } = londonNow(now);
  const today = dayFor(date);
  if (today.open && time >= today.open && (!today.close || time < today.close)) {
    return { open: true, title: "Open now", detail: today.close ? `Until ${clock(today.close)} today` : "Until late tonight" };
  }
  if (today.open && time < today.open) {
    return { open: false, title: `Open today from ${clock(today.open)}`, detail: today.close ? `Until ${clock(today.close)}` : "Until late" };
  }
  for (let i = 1; i <= 30; i++) {
    const d = dayFor(addDays(date, i));
    if (!d.open) continue;
    return { open: false, title: `Next open ${i === 1 ? "tomorrow" : (d.name ?? d.weekday).replaceAll(" ", "\u00a0")}`, detail: d.name && i > 1 ? `${d.weekday}, ${hoursText(d)}` : hoursText(d) };
  }
  return { open: false, title: "Closed at the moment", detail: "Check Instagram for news" };
}

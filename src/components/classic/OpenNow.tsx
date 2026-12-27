"use client";

import { useSyncExternalStore } from "react";
import { status } from "@/lib/opening";

const subscribe = (tick: () => void) => {
  const t = window.setInterval(tick, 30_000);
  return () => window.clearInterval(t);
};
// A string, so React can tell when it has really changed
const read = () => JSON.stringify(status());
const onServer = () => "";

/** "Open now", or when the bar next opens. Always in UK time. */
export default function OpenNow({ className = "" }: { className?: string }) {
  const raw = useSyncExternalStore(subscribe, read, onServer);
  const s = raw
    ? (JSON.parse(raw) as ReturnType<typeof status>)
    : { open: false, title: "Open Wednesday to Saturday", detail: "From 6pm till late" };
  return (
    <p className={className}>
      <strong className="qh-status" data-open={s.open || undefined}>
        {s.title}
      </strong>
      <span className="block">{s.detail}</span>
    </p>
  );
}

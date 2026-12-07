"use client";

import { useState } from "react";

export type AccordionItem = { q: string; a: string };

export default function Accordion({ items, idPrefix = "acc" }: { items: AccordionItem[]; idPrefix?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t-[3px] border-oak">
      {items.map((item, i) => {
        const expanded = open === i;
        const panelId = `${idPrefix}-panel-${i}`;
        const btnId = `${idPrefix}-btn-${i}`;
        return (
          <div key={item.q} className="border-b border-dashed border-black/20">
            <h3 className="m-0 font-body text-base">
              <button
                id={btnId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left font-display text-lg text-ink hover:text-wine"
              >
                {item.q}
                <span
                  aria-hidden="true"
                  className={`shrink-0 text-2xl leading-none text-wine transition-transform ${expanded ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!expanded}
              className="max-w-[65ch] pb-5 text-body"
            >
              <p className="m-0 leading-relaxed">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

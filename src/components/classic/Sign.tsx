"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * The pub's own painted sign, hanging from its bracket. It swings like the
 * real thing: brush past it, press it or scroll and it moves, then settles.
 * The picture is made from the pub's film, straightened and cleaned up.
 */
export default function Sign() {
  const board = useRef<HTMLButtonElement>(null);
  const push = useRef<(v: number) => void>(() => {});

  useEffect(() => {
    const el = board.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let angle = 0;
    let speed = 0;
    let raf = 0;
    let last = 0;

    const frame = (t: number) => {
      const dt = Math.min((t - last) / 1000, 1 / 30);
      last = t;
      // A hanging board: gravity pulls it back, the hinges slow it down
      for (let i = 0; i < 4; i++) {
        speed += (-19 * Math.sin(angle) - 0.62 * speed) * (dt / 4);
        angle += speed * (dt / 4);
      }
      el.style.setProperty("--swing", `${angle}rad`);
      el.style.setProperty("--light", String(1 - angle * 0.55));
      raf = Math.abs(angle) + Math.abs(speed) > 0.002 ? requestAnimationFrame(frame) : 0;
    };
    push.current = (v) => {
      speed = Math.max(-3.4, Math.min(3.4, speed + v));
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    // A breath of wind as the lamp comes on
    const wind = window.setTimeout(() => push.current(-0.95), 700);

    let y = window.scrollY;
    const onScroll = () => {
      const d = window.scrollY - y;
      y = window.scrollY;
      if (y < window.innerHeight) push.current(Math.max(-0.12, Math.min(0.12, d * -0.0025)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(wind);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      push.current = () => {};
    };
  }, []);

  return (
    <div className="qh-sign">
      <button
        ref={board}
        type="button"
        className="qh-board"
        aria-label="The painted Queen’s Head sign. Press to give it a push."
        onClick={() => push.current(-2.5)}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") push.current(-0.55);
        }}
      >
        <span className="qh-face">
          <Image
            src="/images/classic/sign.webp"
            alt=""
            fill
            preload
            sizes="(max-width: 900px) 72vw, 400px"
          />
        </span>
        <span className="qh-edge" />
        <span className="qh-under" />
      </button>
    </div>
  );
}

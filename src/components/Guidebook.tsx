"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Place } from "@/data/local";
import HoldBack from "./HoldBack";
import { useAllowed } from "@/lib/consent";

/**
 * The pub's guidebook: a panel that slides up over the page, so people can
 * read about a place, see the way there and even browse its website without
 * leaving ours.
 *
 * Put `data-place="Name"` on any link and it opens that page. The link keeps
 * its real address, so it still works without JavaScript, and Cmd/Ctrl-click
 * still opens a new tab.
 */
const PUB = "The Queen's Head, High Street, Littlebury CB11 4TD";
const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");
const route = (to: string) =>
  `https://www.google.com/maps?saddr=${encodeURIComponent(PUB)}&daddr=${encodeURIComponent(to)}&output=embed`;

export default function Guidebook({ places }: { places: Place[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const pages = useRef(0); // pages opened inside the embedded website
  const from = useRef<{ link: HTMLElement; y: number; keyboard: boolean } | null>(null); // where to return people to
  const [index, setIndex] = useState<number | null>(null);
  const [site, setSite] = useState(false);
  const [loaded, setLoaded] = useState(""); // the website that has finished opening

  const show = useCallback(
    (i: number) => {
      pages.current = 0;
      setIndex(i);
      setLoaded("");
      setSite(!places[i].mapTo && Boolean(places[i].embed));
      body.current?.scrollTo({ top: 0 });
    },
    [places],
  );

  useEffect(() => {
    const el = dialog.current!;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.<HTMLAnchorElement>("a[data-place]");
      const i = places.findIndex((p) => p.name === link?.dataset.place);
      if (i < 0) return;
      e.preventDefault();
      from.current = { link: link!, y: window.scrollY, keyboard: e.detail === 0 };
      show(i);
      el.showModal();
      // So the phone's Back button closes the panel instead of leaving the site
      window.history.pushState({ guidebook: true }, "");
    };
    const onBack = () => el.open && el.close();
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onBack);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onBack);
    };
  }, [places, show]);

  // Closing goes back over the step added above. If someone has been browsing
  // the embedded website, "back" would only turn its pages, so just close.
  const close = () => {
    const shut = () => dialog.current?.open && dialog.current.close();
    if (!window.history.state?.guidebook || pages.current > 1) return shut();
    window.history.back();
    setTimeout(shut, 200); // in case the browser had nothing to go back to
  };

  // Drag the top of the panel down to put it away
  const drag = useRef<{ y: number; t: number } | null>(null);
  const move = (dy: number) => dialog.current?.style.setProperty("--drag", `${Math.max(0, dy)}px`);
  const endDrag = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dy = e.clientY - drag.current.y;
    const speed = dy / (e.timeStamp - drag.current.t || 1);
    drag.current = null;
    dialog.current?.removeAttribute("data-dragging");
    move(0);
    if (e.type === "pointerup" && (dy > 140 || (dy > 30 && speed > 0.6))) close();
  };

  const place = index === null ? null : places[index];
  const allowed = useAllowed(place ? host(place.url) : "");
  const turn = (step: number) => index !== null && places[index + step];
  const title = place?.name.replace(" & Gardens", "");

  return (
    <dialog
      ref={dialog}
      className="gb"
      aria-labelledby="gb-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === dialog.current && close()}
      onClose={() => {
        setSite(false);
        // Safari can lose both the place on the page and the focused link
        const { link, y, keyboard } = from.current!;
        const restore = () => window.scrollTo({ top: y, behavior: "instant" });
        link.focus({ preventScroll: true, focusVisible: keyboard } as FocusOptions);
        restore();
        requestAnimationFrame(restore);
      }}
    >
      {place && (
        <div className="gb-sheet">
          <header
            className="gb-top"
            onPointerDown={(e) => {
              if ((e.target as Element).closest("button, a")) return;
              drag.current = { y: e.clientY, t: e.timeStamp };
              e.currentTarget.setPointerCapture(e.pointerId);
              dialog.current?.setAttribute("data-dragging", "");
            }}
            onPointerMove={(e) => drag.current && move(e.clientY - drag.current.y)}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <span className="gb-grip" aria-hidden="true" />
            <h2 id="gb-title">{title}</h2>
            <button type="button" className="gb-close" onClick={close}>
              Back to the pub
            </button>
          </header>

          {place.embed && place.mapTo && (
            <div className="gb-views" role="group" aria-label="What to show">
              <button type="button" aria-pressed={!site} onClick={() => { setSite(false); setLoaded(""); }}>Our guide</button>
              <button type="button" aria-pressed={site} onClick={() => setSite(true)}>Their website</button>
            </div>
          )}

          {site ? (
            <div className="gb-site" key={place.url}>
              <p>
                <span>{host(place.url)}</span>
                <a href={place.url} target="_blank" rel="noopener noreferrer">Open in a new tab</a>
              </p>
              <div data-embed tabIndex={-1}>
                <span role="status">{allowed && loaded !== place.url && `Opening ${host(place.url)}…`}</span>
                <HoldBack host={host(place.url)} who={host(place.url)} label="Open it here">
                  {/* No "allow-top-navigation": the site inside can't take over the page */}
                  <iframe
                    src={place.url}
                    title={`${title}: ${host(place.url)}`}
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                    referrerPolicy="strict-origin-when-cross-origin"
                    onLoad={() => {
                      pages.current += 1;
                      setLoaded(place.url);
                    }}
                  />
                </HoldBack>
              </div>
            </div>
          ) : (
            <div className="gb-page" ref={body} key={place.name}>
              <div className="gb-cols">
                {place.plate && (
                  <figure className="gb-plate">
                    <Image src={place.plate.src} alt={place.plate.alt} width={1300} height={502} unoptimized />
                  </figure>
                )}
                <div className="gb-text">
                  {place.distance && <p className="gb-miles">{place.distance} from the pub</p>}
                  <p>{place.desc}</p>
                  {place.see && (
                    <>
                      <h3>Worth seeing</h3>
                      <ul>
                        {place.see.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {place.embed ? (
                    <button type="button" className="btn btn-primary" onClick={() => setSite(true)}>
                      See their website
                    </button>
                  ) : (
                    <p className="gb-out">
                      Check opening times before you go:{" "}
                      <a href={place.url} target="_blank" rel="noopener noreferrer">
                        {host(place.url)}
                      </a>{" "}
                      (opens in a new tab)
                    </p>
                  )}
                </div>
                {place.mapTo && (
                  <div className="gb-map" data-embed tabIndex={-1}>
                    <HoldBack host="google.com" who="Google Maps" label="Show the way on a map">
                      <iframe src={route(place.mapTo)} title={`Map of the way from the pub to ${title}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                    </HoldBack>
                  </div>
                )}
              </div>
            </div>
          )}

          <nav className="gb-turn" aria-label="More places">
            {[-1, 1].map((step) => {
              const next = turn(step);
              return next ? (
                <button key={step} type="button" onClick={() => show(index! + step)}>
                  <span className="sr-only">{step < 0 ? "Previous" : "Next"}: </span>
                  {step < 0 && <span aria-hidden="true">←</span>}
                  <span>{next.name.replace(" & Gardens", "")}</span>
                  {step > 0 && <span aria-hidden="true">→</span>}
                </button>
              ) : (
                <span key={step} />
              );
            })}
          </nav>
        </div>
      )}
    </dialog>
  );
}

import Image from "next/image";
import Crown from "./Crown";
import Guidebook from "@/components/Guidebook";
import { attractions } from "@/data/local";

/**
 * The road to the pub, drawn like the strip maps coach travellers carried.
 * Names, distances and links come from src/data/local.ts.
 */
const STOPS = ["Thaxted", "Saffron Walden", "Audley End House & Gardens", "", "IWM Duxford", "Cambridge"];
const DIRECTION: Record<string, string> = {
  "Audley End House & Gardens": "Jacobean mansion and Capability Brown parkland",
  "Saffron Walden": "Market town, with a turf maze on the Common",
  Thaxted: "Medieval Guildhall and John Webb’s Windmill",
  "IWM Duxford": "Nearly 200 aircraft on a former RAF airfield",
  Cambridge: "The colleges, the Backs and the river",
};

const places = STOPS.flatMap((name) => attractions.find((x) => x.name === name) ?? []);

export default function Road() {
  return (
    <div className="qh-road">
      <figure className="qh-plate">
        <Image src="/images/classic/audley-engraving.webp" alt="An engraving of the front of Audley End House" width={1600} height={618} unoptimized />
        <figcaption>Audley End House, one mile from the bar</figcaption>
      </figure>
      <div className="qh-strip">
        <svg className="qh-lane qh-lane-wide" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
          <path className="edge" pathLength="1" d="M0 74C90 40 150 40 240 66s160 34 260 6 150-40 240-8 170 34 250 2 140-26 210-6" />
          <path className="mid" d="M0 74C90 40 150 40 240 66s160 34 260 6 150-40 240-8 170 34 250 2 140-26 210-6" />
        </svg>
        <svg className="qh-lane qh-lane-tall" viewBox="0 0 60 900" preserveAspectRatio="none" aria-hidden="true">
          <path className="edge" pathLength="1" d="M30 0C8 80 8 130 30 200s22 130 0 210-20 130 2 210 14 180-2 280" />
          <path className="mid" d="M30 0C8 80 8 130 30 200s22 130 0 210-20 130 2 210 14 180-2 280" />
        </svg>
        <ol>
          {STOPS.map((name) => {
            const a = attractions.find((x) => x.name === name);
            return a ? (
              <li key={name}>
                <span className="miles">{a.distance}</span>
                <a href={a.url} data-place={a.name} aria-haspopup="dialog">
                  {name.replace(" & Gardens", "")}
                </a>
                <span className="note">{DIRECTION[name]}</span>
              </li>
            ) : (
              <li key="pub" className="pub">
                <Crown />
                <strong>The Queen’s Head</strong>
                <span className="note">High Street, Littlebury</span>
              </li>
            );
          })}
        </ol>
      </div>
      <Guidebook places={places} />
    </div>
  );
}

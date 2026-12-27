import { site } from "@/data/site";
import HoldBack from "./HoldBack";

export default function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div
      data-embed
      tabIndex={-1}
      className={`relative h-[380px] overflow-hidden rounded-[var(--radius-lg)] border border-black/8 bg-plaster shadow-lift lg:h-[520px] ${className}`}
    >
      {/* Shows until the map is allowed to load, or if it's blocked */}
      <div className="absolute inset-0 grid place-content-center gap-6 p-8 text-center">
        <div>
          <p className="font-display text-xl text-ink">
            {site.address.line1}, {site.address.town}, {site.address.postcode}
          </p>
          <a
            href={site.map.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-semibold text-wine underline"
          >
            Open in Google Maps
          </a>
        </div>
        <HoldBack host="google.com" who="Google Maps" label="Show the map here">
          <iframe
            src={site.map.embedSrc}
            title={`Map showing ${site.legalName}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 block h-full w-full border-0"
          />
        </HoldBack>
      </div>
    </div>
  );
}

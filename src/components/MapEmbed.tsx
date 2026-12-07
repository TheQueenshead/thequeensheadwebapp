import { site } from "@/data/site";

export default function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[var(--radius-lg)] border border-black/8 bg-plaster shadow-lift ${className}`}>
      {/* Shows through until the map loads, or if it's blocked */}
      <div className="absolute inset-0 grid place-items-center p-8 text-center">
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
      </div>
      <iframe
        src={site.map.embedSrc}
        title={`Map showing ${site.legalName}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="relative block h-[380px] w-full border-0 lg:h-[520px]"
      />
    </div>
  );
}

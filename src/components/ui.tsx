import Image from "next/image";
import Link from "next/link";
import { img, type ImageKey } from "@/data/images";
import { site } from "@/data/site";
import { clock, dayFor, hoursText, londonNow } from "@/lib/opening";

/* ---------- Photo: next/image wrapper keyed to images.ts ---------- */
export function Photo({
  id,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  fill = true,
}: {
  id: ImageKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
}) {
  const { src, alt } = img(id);
  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      sizes={sizes}
      preload={priority}
      className={`object-cover ${className}`}
    />
  );
}

/* ---------- Page hero (inner pages) ----------
   Same language as the homepage: oxblood ground, gold Caslon, and the photo
   in a moulded frame like the painted sign. */
export function PageHero({
  title,
  lede,
  image,
  caption,
  children,
}: {
  title: string;
  lede?: string;
  image?: ImageKey;
  caption?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <section className="bg-oxblood text-white">
        <div
          className={`container-site grid items-center gap-10 pb-16 pt-10 md:pb-20 md:pt-14 ${
            image ? "md:grid-cols-[1.15fr_1fr] md:gap-16" : ""
          }`}
        >
          <div className="hero-in">
            <h1 className="max-w-[16ch] text-balance text-5xl leading-[0.98] text-gold md:text-[5rem]">{title}</h1>
            {lede && <p className="mt-6 max-w-[52ch] text-pretty text-lg text-white">{lede}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
          {image && (
            <figure className="mx-auto w-full max-w-[420px] md:max-w-none">
              <div className="qh-frame">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Photo id={image} sizes="(max-width: 768px) 90vw, 45vw" priority className="hero-photo" />
                </div>
              </div>
              {caption && <figcaption className="mt-4 text-sm text-white">{caption}</figcaption>}
            </figure>
          )}
        </div>
      </section>
      <TimberBand />
    </>
  );
}

/* ---------- Opening hours board ----------
   Painted-board style: the full week, public days in gold, private-hire
   days muted. Reads straight from site.hours. */
export function HoursBoard({ className = "" }: { className?: string }) {
  return (
    <div className={`qh-frame qh-frame-pad bg-oxblood text-white ${className}`}>
      <h2 className="text-center text-4xl text-gold">Opening hours</h2>
      <ul className="mt-6 divide-y divide-gold/30 border-y border-gold/30">
        {site.hours.map((h) => {
          const open = Boolean(h.close);
          return (
            <li key={h.day} className="flex items-baseline justify-between gap-4 py-2.5">
              <span className={`font-display text-lg ${"text-white"}`}>{h.day}</span>
              <span className={`text-sm ${open ? "font-semibold text-gold" : "text-white"}`}>
                {open ? `${clock(h.open)} ${h.close === "close" ? "till late" : `to ${clock(h.close)}`}` : "Private hire"}
              </span>
            </li>
          );
        })}
      </ul>
      <SpecialHours />
      {site.comingSoon.menu && (
        <p className="mt-5 text-center text-sm text-white">Drinks only for now. Food is coming soon.</p>
      )}
    </div>
  );
}

/** Christmas, bank holidays and the like, from site.specialHours */
function SpecialHours() {
  const days = site.specialHours.filter((d) => d.date >= londonNow().date).map((d) => dayFor(d.date));
  if (!days.length) return null;
  const closed = days.filter((d) => !d.open).at(-1);
  return (
    <div className="mt-6 text-center">
      <h3 className="text-2xl text-gold">Holiday hours</h3>
      <ul className="mt-2 leading-relaxed">
        {closed && (
          <li>
            Closed until {closed.weekday} {Number(closed.date.slice(8))}
          </li>
        )}
        {days.filter((d) => d.open).map((d) => (
          <li key={d.date}>
            {d.name ?? d.weekday}: {hoursText(d)}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Section wrapper ---------- */
export function Section({
  children,
  tone = "cream",
  className = "",
  id,
}: {
  children: React.ReactNode;
  tone?: "cream" | "white" | "ink" | "wine";
  className?: string;
  id?: string;
}) {
  const tones = {
    cream: "bg-cream",
    white: "bg-white",
    ink: "bg-oxblood text-white [&_h2]:text-white [&_h3]:text-white",
    wine: "bg-wine text-white [&_h2]:text-white [&_h3]:text-white",
  };
  return (
    <section id={id} className={`py-16 md:py-24 ${tones[tone]} ${className}`}>
      <div className="container-site">{children}</div>
    </section>
  );
}

export function SectionHead({
  title,
  lede,
  center = false,
  light = false,
}: {
  title: string;
  lede?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`reveal mb-10 max-w-[680px] ${center ? "mx-auto text-center" : ""}`}>
      <h2 className="text-balance text-4xl md:text-[3.4rem]">{title}</h2>
      {lede && <p className={`mt-4 text-pretty text-lg ${light ? "text-white" : "text-body"}`}>{lede}</p>}
    </div>
  );
}

/* ---------- Big photo tile with overlay (Pig-hotel style) ---------- */
export function ImageTile({
  href,
  image,
  title,
  subtitle,
  className = "",
  tall = false,
}: {
  href: string;
  image: ImageKey;
  title: string;
  subtitle?: string;
  className?: string;
  tall?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group lift relative block overflow-hidden rounded-[var(--radius-md)] no-underline hover:no-underline ${
        tall ? "aspect-[3/4]" : "aspect-[4/3]"
      } ${className}`}
    >
      <Photo
        id={image}
        className="transition-transform duration-700 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <h3 className="flex items-center gap-2 text-2xl text-white">
          {title}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </h3>
        {subtitle && <p className="mt-1 text-sm text-white">{subtitle}</p>}
      </div>
    </Link>
  );
}

/* ---------- Call-to-action band ---------- */
export function CTABand({
  title,
  text,
  primary,
  secondary,
  tone = "wine",
}: {
  title: string;
  text?: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  tone?: "wine" | "ink";
}) {
  return (
    <Section tone={tone} className="!py-14">
      <div className="reveal flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl md:text-4xl">{title}</h2>
          {text && <p className="mt-2 max-w-[56ch] text-white">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={primary.href} className="btn btn-gold">
            {primary.label}
          </Link>
          {secondary && (
            <Link href={secondary.href} className="btn btn-outline-light">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </Section>
  );
}

/* ---------- Card ---------- */
export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`border-t border-wine pt-5 ${className}`}>
      {children}
    </div>
  );
}

/* ---------- Scope note (things the client should know) ---------- */
export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-[var(--radius-sm)] bg-wine/[0.06] px-5 py-4 text-sm text-body">
      {children}
    </div>
  );
}

/* ---------- Moulding ----------
   The gold lines round the painted sign, used as the rule between sections. */
export function TimberBand({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`timber-band ${className}`} />;
}

/* ---------- Form panel ----------
   Every form sits on the same panel: white, a heavy oak rail along the top
   like the beam over a doorway, and a hairline border instead of a shadow. */
export function FormPanel({
  children,
  className = "",
  title,
  lede,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
  lede?: string;
}) {
  return (
    <div className={`form-panel ${className}`}>
      {title && <h2 className="text-2xl">{title}</h2>}
      {lede && <p className="mt-1 text-sm text-muted">{lede}</p>}
      <div className={title || lede ? "mt-7" : ""}>{children}</div>
    </div>
  );
}

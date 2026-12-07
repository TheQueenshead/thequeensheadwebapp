import Image from "next/image";
import Link from "next/link";
import { img, type ImageKey } from "@/data/images";
import { site } from "@/data/site";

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
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}

/* ---------- Page hero (inner pages) ----------
   Same language as the homepage: dark ground, the photo set in a framed
   panel like the pub sign, and the timber band underneath. */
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
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_40%,rgba(232,201,153,0.14),transparent_60%)]"
        />
        <div
          className={`container-site grid items-center gap-10 py-12 md:py-16 ${
            image ? "md:grid-cols-[1.15fr_1fr] md:gap-14" : ""
          }`}
        >
          <div className="hero-in">
            <h1 className="max-w-[18ch] text-balance text-4xl leading-[1.05] text-white md:text-[3.5rem]">
              {title}
            </h1>
            {lede && <p className="mt-5 max-w-[56ch] text-pretty text-lg text-white/85">{lede}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
          {image && (
            <figure className="mx-auto w-full max-w-[420px] md:max-w-none">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-sm)] ring-1 ring-gold/40 ring-offset-8 ring-offset-ink">
                <Photo id={image} sizes="(max-width: 768px) 90vw, 45vw" priority className="hero-photo" />
              </div>
              {caption && <figcaption className="mt-5 text-sm text-white/65">{caption}</figcaption>}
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
    <div className={`rounded-[var(--radius-md)] bg-ink p-7 text-white shadow-lift md:p-9 ${className}`}>
      <h2 className="text-center text-3xl text-gold">Opening hours</h2>
      <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
        {site.hours.map((h) => {
          const open = Boolean(h.close);
          return (
            <li key={h.day} className="flex items-baseline justify-between gap-4 py-2.5">
              <span className={`font-display text-lg ${open ? "text-white" : "text-white/60"}`}>{h.day}</span>
              <span className={`text-sm ${open ? "font-semibold text-gold" : "text-white/60"}`}>
                {open ? `${h.open} – ${h.close}` : "Private hire"}
              </span>
            </li>
          );
        })}
      </ul>
      {site.comingSoon.menu && (
        <p className="mt-5 text-center text-sm text-white/75">Drinks only for now. Food is coming soon.</p>
      )}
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
    ink: "bg-ink text-white [&_h2]:text-white [&_h3]:text-white",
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
      <h2 className="text-balance text-3xl md:text-[2.6rem]">{title}</h2>
      {lede && <p className={`mt-4 text-pretty text-lg ${light ? "text-white/80" : "text-muted"}`}>{lede}</p>}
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
        {subtitle && <p className="mt-1 text-sm text-white/80">{subtitle}</p>}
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
          {text && <p className="mt-2 max-w-[56ch] text-white/85">{text}</p>}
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
    <div className={`border-t-[3px] border-oak pt-5 ${className}`}>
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

/* ---------- Timber band ----------
   The building's own pattern: close-studded oak framing with limewashed
   panels between, as on the front of the Queen's Head. Used as a divider
   in place of decorative rules. */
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

import Image from "next/image";
import Link from "next/link";
import { Photo } from "@/components/ui";
import StoryVideo from "@/components/StoryVideo";
import NewsletterForm from "@/components/forms/NewsletterForm";
import Bracket from "@/components/classic/Bracket";
import Keys from "@/components/classic/Keys";
import OpenNow from "@/components/classic/OpenNow";
import Road from "@/components/classic/Road";
import Sign from "@/components/classic/Sign";
import { site } from "@/data/site";
import { events } from "@/data/events";
import { upcoming, eventDateParts } from "@/lib/events";
import { addDays, dayFor, hoursText, londonNow } from "@/lib/opening";

// The occasions on the pub's own poster
const OCCASIONS = ["Birthdays", "Anniversaries", "Weddings", "Engagements", "Baby showers", "Hen & stag dos", "Family gatherings"];

/** Homepage while site.comingSoon.home is true: drinks now, food soon. */
export default function ComingSoonLanding() {
  const today = londonNow().date;
  const special = site.specialHours.filter((s) => s.date >= today).map((s) => dayFor(s.date));
  const closedDays = special.filter((d) => !d.open);
  const openDays = special.filter((d) => d.open);
  const lastClosed = closedDays.at(-1);
  const next = upcoming(events).slice(0, 4);
  // The first ordinary opening day after the special ones
  const back = special.length
    ? Array.from({ length: 10 }, (_, i) => dayFor(addDays(special.at(-1)!.date, i + 1))).find((d) => d.open)
    : undefined;

  return (
    <>
      {/* ---------- HERO: the pub's poster, with the real sign hanging in it ---------- */}
      <section className="qh-hero">
        <h1>
          <span>The Queen’s</span> <span>Head</span>
          <span className="sr-only">, Littlebury</span>
        </h1>
        <div className="qh-hang">
          <Bracket />
          <Sign />
        </div>
        <div className="qh-intro">
          <p className="qh-lede">A 14th-century pub on Littlebury High Street, with six bedrooms upstairs.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/private-dining" className="btn btn-gold">Private hire</Link>
            <Link href="/rooms" className="btn btn-outline-light">Stay the night</Link>
          </div>
        </div>
        <div className="qh-card">
          <OpenNow />
          <p className="qh-card-place">
            High Street, Littlebury
            <br />
            Saffron Walden, {site.address.postcode}
          </p>
          <a href={site.map.directionsUrl} target="_blank" rel="noopener noreferrer">
            Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
          </a>
        </div>
      </section>

      {/* ---------- DATES FOR YOUR DIARY ---------- */}
      <section id="visit" className="qh-diary scroll-mt-20">
        <div className="qh-bill">
          <h2>Dates for your diary</h2>
          <div className="qh-bill-cols">
            <div>
              <h3>Opening hours</h3>
              <dl className="qh-hours">
                {special.length > 0 ? (
                  <>
                    {lastClosed && (
                      <div className="shut">
                        <dt>Until {lastClosed.weekday.slice(0, 3)} {eventDateParts(lastClosed.date).day} {eventDateParts(lastClosed.date).mon}</dt>
                        <dd>Closed</dd>
                      </div>
                    )}
                    {openDays.map((d) => (
                      <div key={d.date}>
                        <dt>{d.name ?? d.weekday}</dt>
                        <dd>{hoursText(d)}</dd>
                      </div>
                    ))}
                    {back && (
                      <div>
                        <dt>From {back.weekday.slice(0, 3)} {eventDateParts(back.date).day} {eventDateParts(back.date).mon}</dt>
                        <dd>Normal hours</dd>
                      </div>
                    )}
                  </>
                ) : null}
                <div>
                  <dt>Wednesday to Saturday</dt>
                  <dd>6pm till late</dd>
                </div>
                <div>
                  <dt>Private hire</dt>
                  <dd>Seven days a week</dd>
                </div>
              </dl>
            </div>
            <div>
              <h3>What’s on</h3>
              {next.length > 0 ? (
                <ul className="qh-events">
                  {next.map((e) => {
                    const d = eventDateParts(e.date);
                    return (
                      <li key={e.slug}>
                        <time dateTime={e.date}>
                          <span>{d.mon}</span>
                          <b>{d.day}</b>
                        </time>
                        <div>
                          <h4>{e.title}</h4>
                          <p>
                            {d.weekday}, {e.time}
                            {e.price ? `. ${e.price}.` : "."}
                          </p>
                          <Link href={`/events#${e.slug}`}>
                            About this evening<span className="sr-only">: {e.title}</span>
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-5">
                  New dates go on{" "}
                  <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a> first.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- THE BAR ---------- */}
      <section className="qh-photo">
        <Photo id="fireplace" sizes="100vw" />
        <div className="qh-photo-text">
          <h2>A pint, a glass of wine and a seat by the fire</h2>
          <p>
            Dogs are welcome too. It’s drinks only for now, while the kitchen gets ready.
          </p>
        </div>
      </section>

      {/* ---------- ROOMS ---------- */}
      <section className="qh-rooms">
        <Keys />
        <div className="qh-rooms-text">
          <h2>Six keys behind the bar</h2>
          <p>
            Our six en-suite bedrooms are now open. Have one more by the fire, then take the stairs
            to bed. Audley End House is a mile away in the morning.
          </p>
          <Link href="/rooms" className="btn btn-gold">Ask about a room</Link>
        </div>
      </section>

      {/* ---------- THE ROAD ---------- */}
      <section className="qh-way">
        <div className="qh-way-head">
          <h2>On the old road to Cambridge</h2>
          <p>
            A timber-framed, Grade II listed inn in the middle of the village, with plenty to see on
            either side of it.
          </p>
        </div>
        <Road />
        <p className="qh-way-foot">
          Distances are roughly how far each place is from the pub. The road isn’t to scale.{" "}
          <Link href="/about">Our story and local walks</Link>
        </p>
      </section>

      {/* ---------- PRIVATE HIRE ---------- */}
      <section className="qh-hire">
        <div className="qh-hire-photo">
          <Photo id="privateDining" sizes="(max-width: 900px) 100vw, 55vw" />
        </div>
        <div className="qh-hire-text">
          <h2>Have the pub to yourselves</h2>
          <p className="qh-occasions">
            {OCCASIONS.map((o, i) => (
              <span key={o}>
                {o}
                {i < OCCASIONS.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
          <p>Private hire, seven days a week. Tell us what you’re planning and we’ll look after the rest.</p>
          <Link href="/private-dining" className="btn btn-primary">Plan your event</Link>
        </div>
      </section>

      {/* ---------- FILM ---------- */}
      <section className="qh-film">
        <div>
          <h2>Go on, come say allo</h2>
          <p>
            When we opened the doors we made a little film about it, starring Cliff Parisi and a
            cast of local legends from Littlebury and Saffron Walden.
          </p>
        </div>
        <StoryVideo />
      </section>

      {/* ---------- FOOD SOON + NEWSLETTER ---------- */}
      <section id="notify" className="qh-soon scroll-mt-20">
        <div>
          <h2>Food is coming soon</h2>
          <p>Leave your email and you’ll be first to see the menu, and first to hear when the kitchen opens.</p>
        </div>
        <NewsletterForm />
      </section>

      {/* ---------- CLOSING PLATE ---------- */}
      <div className="qh-plate-queen">
        <Image src="/images/classic/queen-engraving.webp" alt="The queen from the pub sign, as an engraving" width={1100} height={1155} unoptimized />
      </div>
    </>
  );
}

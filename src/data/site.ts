/**
 * SITE-WIDE SETTINGS
 * ------------------------------------------------------------------
 * Everything the client still needs to confirm lives here. Anything
 * marked TODO is a stand-in — replace it and the whole site updates.
 */
export const site = {
  name: "The Queen’s Head",
  legalName: "The Queen’s Head Inn, Littlebury",
  tagline: "A 14th-century inn in the Essex countryside",
  description:
    "The Queen’s Head is a restored 14th-century village pub and inn in Littlebury, near Saffron Walden and Audley End. A well-kept bar, private hire seven days a week, six bedrooms upstairs and a warm welcome.",
  url: "https://www.thequeensheadlittlebury.co.uk",

  address: {
    line1: "High Street",
    town: "Littlebury",
    county: "Saffron Walden, Essex",
    postcode: "CB11 4TD",
    country: "United Kingdom",
  },
  // Google Maps embed + directions. Replace with the pub's own Google
  // Business Profile place link once confirmed.
  map: {
    embedSrc:
      "https://www.google.com/maps?q=The+Queen's+Head,+Littlebury,+Saffron+Walden&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=The+Queen's+Head+Littlebury+Saffron+Walden",
    reviewsUrl:
      "https://www.google.com/maps/search/?api=1&query=The+Queen's+Head+Littlebury", // TODO Google reviews link
  },

  // Phone and WhatsApp are hidden everywhere on the site while empty.
  phone: "", // TODO the pub's phone number, e.g. "01799 123 456"
  phoneHref: "", // TODO same number in tel: form, e.g. "tel:+441799123456"
  email: "info@thequeensheadlittlebury.co.uk",
  whatsapp: "", // TODO WhatsApp business number, international format, no +, e.g. "447123456789"

  // The pub's only social account.
  social: {
    instagram: "https://www.instagram.com/thequeensheadlittlebury/",
  },

  /**
   * PAGES NOT READY YET
   * true  → the page shows a "coming soon" message.
   * false → the page shows the full content from menu.ts / rooms.ts
   *         (only switch off once that content is real and signed off).
   */
  comingSoon: {
    // true → the homepage shows the "bar open, food coming soon" landing page
    home: true,
    menu: true,
    rooms: true,
  },

  // false → every menu price shows as "Ask" (prices stay in menu.ts, ready
  // to switch back on once they've been checked and confirmed).
  showMenuPrices: false,

  // The pub's Booking.com property page. While rooms are "coming soon" the
  // site sends guests here to see the rooms, photos and rates. Buttons
  // appear automatically once this is filled in.
  bookingComUrl: "", // TODO paste the Booking.com listing link

  // Open to the public Wed–Sat from 6pm until close. Every other day is
  // private bookings only. "close" is shown as-is; when the pub gives a
  // fixed closing time (e.g. "23:00") put it in and Google will pick it up.
  hours: [
    { day: "Monday", open: "Private bookings", close: "" },
    { day: "Tuesday", open: "Private bookings", close: "" },
    { day: "Wednesday", open: "18:00", close: "close" },
    { day: "Thursday", open: "18:00", close: "close" },
    { day: "Friday", open: "18:00", close: "close" },
    { day: "Saturday", open: "18:00", close: "close" },
    { day: "Sunday", open: "Private bookings", close: "" },
  ],
  /**
   * SPECIAL DAYS (bank holidays, Christmas, private closures)
   * These override the normal week above, everywhere on the site, and
   * disappear once they've passed. Leave open/close out for a closed day.
   * Source: the pub's Christmas opening hours poster, 17 December 2026.
   */
  specialHours: [
    { date: "2026-12-26", name: "Boxing Day" },
    { date: "2026-12-27" },
    { date: "2026-12-28" },
    { date: "2026-12-29" },
    { date: "2026-12-30" },
    { date: "2026-12-31", name: "New Year’s Eve", open: "14:00", close: "19:00" },
    { date: "2027-01-01", name: "New Year’s Day", open: "14:00", close: "19:00" },
  ] as { date: string; name?: string; open?: string; close?: string }[],

  // Shown on the home, contact, book and menu pages. While
  // comingSoon.menu is true the site adds "drinks only, food coming soon".
  openingHours: [
    { label: "Open to all", value: "Wed to Sat, 6pm till late" },
    { label: "Private bookings", value: "7 days a week" },
  ],

  /**
   * HERO BACKGROUND VIDEO (home page)
   * A short, muted, looping clip behind the headline — 10–30 seconds, no
   * sound needed, ideally under 5 MB (1280×720 H.264 MP4 is plenty; use
   * HandBrake or ffmpeg to compress the client's film).
   * Put the file at /public/video/hero.mp4 and set src: "/video/hero.mp4".
   * Leave src empty to use the poster photo instead.
   * A muted MP4 is the only format browsers will autoplay reliably —
   * YouTube/Vimeo can't be used as a silent background.
   */
  heroVideo: {
    src: "", // TODO e.g. "/video/hero.mp4"
    poster: "pubSign", // key from images.ts, shown until the video plays
  },

  /**
   * STORY / PROMO VIDEO (the full film with sound, in the "Our story on film"
   * section further down the home page)
   * type "mp4"     → src is a path in /public (e.g. "/video/story.mp4") or a CDN URL
   * type "youtube" → src is the YouTube video ID (e.g. "dQw4w9WgXcQ")
   * type "vimeo"   → src is the Vimeo video ID
   * Leave src empty to show the poster image with a "video coming soon" note.
   */
  video: {
    type: "mp4" as "mp4" | "youtube" | "vimeo",
    src: "/video/story.mp4",
    poster: "pubSign", // key from images.ts
    title: "Welcome to The Queen’s Head",
    portrait: true, // true for a vertical (phone / Stories) video, false for widescreen
  },

  /**
   * REVIEWS (home page)
   * Only ever paste in genuine reviews, word for word, from the named
   * source — publishing made-up reviews is unlawful in the UK (DMCC Act
   * 2024). The whole section stays hidden while this list is empty.
   * e.g. { name: "Sarah M.", source: "Google", rating: 5, text: "…" }
   */
  /**
   * PRIVATE HIRE FACTS (Private Hire page)
   * Each line only appears once it's filled in, so leave anything that
   * hasn't been confirmed empty.
   */
  privateHire: {
    capacity: "", // TODO e.g. "Up to 40 seated, 80 standing"
    priceGuide: "", // TODO e.g. "Room hire from £150; food and drinks quoted per event"
    catering: "", // TODO what's possible while the kitchen is closed, e.g. "You’re welcome to bring in your own caterer"
    replyWithin: "", // TODO e.g. "48 hours"
  },

  reviews: [] as { name: string; source: string; rating: number; text: string }[],
  // The live Google rating badge, e.g. { score: "4.7", count: "312" }.
  // Hidden while null. Keep it in step with the Google Business Profile.
  googleRating: null as { score: string; count: string } | null,
};

export type Site = typeof site;

/**
 * IMAGE SWAP LIST
 * ------------------------------------------------------------------
 * Every photo on the site is referenced by a key from this file. The
 * current values are royalty-free Unsplash stand-ins so the design can
 * be reviewed before the client's photography arrives.
 *
 * TO REPLACE A PHOTO: drop the real file into /public/images and change
 * the `src` to "/images/your-file.jpg". Keep the alt text honest.
 */
export type SiteImage = { src: string; alt: string };

/**
 * Set NEXT_PUBLIC_IMAGE_SOURCE=local in .env.local to use the plain
 * colour placeholders in /public/placeholders instead of Unsplash —
 * handy for working offline or checking layout without photography.
 */
const useLocal = process.env.NEXT_PUBLIC_IMAGE_SOURCE === "local";
const u = (id: string, w = 1600) =>
  useLocal
    ? `/placeholders/${id}.jpg`
    : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  // Stills from the pub's own film (public/video/story.mp4). These are the
  // Queen's Head's own footage, so they're used where the real place matters.
  pubSign: {
    src: "/images/film/pub-sign.jpg",
    alt: "The painted Queen’s Head sign hanging outside the pub at dusk, lit windows beside it",
  },
  handpump: {
    src: "/images/film/handpump.jpg",
    alt: "A Timothy Taylor’s Landlord hand pump on the bar",
  },
  pints: {
    src: "/images/film/pints.jpg",
    alt: "Three pints raised together across a table in the bar",
  },
  fire: {
    src: "/images/film/fire.jpg",
    alt: "A log fire glowing beyond a polished table",
  },
  barRoom: {
    src: "/images/film/bar-room.jpg",
    alt: "The bar room in the evening, chairs up on the tables and light through a sash window",
  },

  // Stock stand-ins. Several don't show what their key names; the alt text
  // describes what is actually in each photo until real photography arrives.
  // Exterior / venue
  exteriorEvening: {
    src: u("photo-1572116469696-31de0f17cc34"),
    alt: "A modern cocktail bar lit by hanging bulbs",
  },
  exteriorDay: {
    src: u("photo-1529543544282-ea669407fca3"),
    alt: "A plate of food beside a glass of red wine",
  },
  barInterior: {
    src: "/images/classic/pub-dog.jpg", // Unsplash photo-1588099631365
    alt: "A dog lying on a red rug in front of an open pub fire",
  },
  fireplace: {
    src: "/images/classic/pint-by-the-fire.jpg", // Unsplash photo-1652862730477
    alt: "A pint of ale and a glass of white wine on a copper table beside a fire",
  },
  diningRoom: {
    src: u("photo-1517248135467-4c7edcad34c4"),
    alt: "A modern restaurant dining room with dark chairs",
  },
  privateDining: {
    src: "/images/classic/long-table.jpg", // Unsplash photo-1536392706976
    alt: "A long table laid for a party, with flowers and candlelight",
  },
  garden: {
    src: u("photo-1592861956120-e524fc739696"),
    alt: "Friends eating together at a restaurant table",
  },

  // Food & drink
  roast: {
    src: u("photo-1544025162-d76694265947"),
    alt: "A rack of ribs on a board with tomatoes and dips",
  },
  steak: {
    src: u("photo-1600891964092-4316c288032e"),
    alt: "Char-grilled steak with seasonal vegetables",
  },
  fishChips: {
    src: u("photo-1579208030886-b937da0925dc"),
    alt: "Beer-battered fish and chips",
  },
  dessert: {
    src: u("photo-1551024506-0bccd828d307"),
    alt: "Caramel sauce pouring onto a dessert",
  },
  ale: {
    src: u("photo-1436076863939-06870fe779c2"),
    alt: "Two beer bottles raised against a sunset",
  },
  wine: {
    src: u("photo-1510812431401-41d2bd2722f3"),
    alt: "Friends raising glasses of red wine",
  },
  chef: {
    src: u("photo-1577219491135-ce391730fb2c"),
    alt: "A chef working under copper heat lamps",
  },


  // Local area
  audleyEnd: {
    src: "/images/classic/audley-end.jpg", // Pixabay #5076084
    alt: "The front of Audley End House and its gardens",
  },
  countryside: {
    src: u("photo-1500382017468-9049fed747ef"),
    alt: "Farmland at sunset",
  },
  saffronWalden: {
    src: u("photo-1596436889106-be35e843f974"),
    alt: "A swimming pool lined with palm trees at dusk",
  },
  walking: {
    src: u("photo-1551632811-561732d1e306"),
    alt: "Two walkers on a mountain footpath",
  },

  // People / events
  team: {
    src: u("photo-1556910103-1c02745aae4d"),
    alt: "Friends cooking together in a kitchen",
  },
  liveMusic: {
    src: u("photo-1511671782779-c97d3d27a1d4"),
    alt: "Acoustic musician performing in a pub",
  },
  quiz: {
    src: u("photo-1543007630-9710e4a00a20"),
    alt: "A bar lit by rows of hanging bulbs",
  },
  // People eating — About and Private Dining pages
  sharingTable: {
    src: u("photo-1576867757603-05b134ebc379"),
    alt: "Friends reaching across a table of small plates to share",
  },
  friendsToast: {
    src: "/images/friends-toast-dinner.jpg", // Pixabay #8381812
    alt: "Friends raising a toast over dinner by candlelight",
  },
  candlelitParty: {
    src: u("photo-1601118964938-228a89955311"),
    alt: "A group raising their glasses over a candlelit dinner table",
  },
  friendsDinner: {
    src: u("photo-1533777419517-3e4017e2e15a"),
    alt: "A family raising glasses over dinner",
  },
  celebration: {
    src: u("photo-1530103862676-de8c9debad1d"),
    alt: "Balloons on a ceiling",
  },
  giftCard: {
    src: u("photo-1513885535751-8b9238bd345a"),
    alt: "A wrapped gift with a ribbon on a wooden table",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
export const img = (key: ImageKey) => images[key];

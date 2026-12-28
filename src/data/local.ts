/**
 * LOCAL AREA — things to do and walks, shown on the About page.
 * Every fact here was checked against the source linked in `url`
 * (September 2026; `see` lists December 2026). Distances are by road from
 * the pub, rounded. If you add something, check opening days and prices on the
 * official site first.
 */

/**
 * A page in the slide-up guidebook (see components/Guidebook.tsx).
 * `embed`  their website allows itself to be shown inside ours. Many don't
 *          (English Heritage, IWM and Linton Zoo block it), so test before
 *          setting it: a blocked site shows as an empty box.
 * `plate`  an engraving in /public/images/classic
 * `see`    a few things worth seeing, checked against the place's own website or press
 */
export type Place = {
  name: string;
  distance?: string;
  desc: string;
  url: string;
  embed?: boolean;
  plate?: { src: string; alt: string };
  see?: string[];
  /** What to give Google Maps as the destination */
  mapTo?: string;
};

export const attractions: (Place & { distance: string })[] = [
  {
    name: "Audley End House & Gardens",
    distance: "1 mile",
    desc: "A Jacobean mansion run by English Heritage, set in Capability Brown parkland, with a Victorian service wing and stables to explore.",
    url: "https://www.english-heritage.org.uk/visit/places/audley-end-house-and-gardens/",
    plate: { src: "/images/classic/audley-engraving.webp", alt: "An engraving of the front of Audley End House" },
    see: [
      "The great hall and state rooms",
      "The service wing, set out as it was in the 1880s",
      "Horses in the stable yard",
      "The organic walled kitchen garden",
    ],
    mapTo: "Audley End House, Saffron Walden",
  },
  {
    name: "Audley End Enchanted Railway",
    distance: "1 mile",
    desc: "A miniature railway through the woods on the Audley End estate, with woodland trails, den building and seasonal themed train rides. A favourite with families; check the website for open dates.",
    url: "https://www.audley-end-railway.co.uk/",
    embed: true,
    mapTo: "Audley End Enchanted Railway, Saffron Walden",
  },
  {
    name: "Saffron Walden",
    distance: "1.5 miles",
    desc: "The market town next door, with a market every Tuesday and Saturday. On the Common is the largest surviving historic turf maze in England, first recorded in 1699.",
    url: "https://visitsaffronwalden.gov.uk/",
    embed: true,
    plate: { src: "/images/classic/saffron-engraving.webp", alt: "An engraving of the saffron crocus, the flower that gave Saffron Walden its name" },
    see: [
      "The market, every Tuesday and Saturday",
      "The turf maze on the Common",
      "St Mary’s Church",
      "Bridge End Garden, free to visit",
    ],
    mapTo: "Market Place, Saffron Walden",
  },
  {
    name: "Bridge End Garden",
    distance: "1.5 miles",
    desc: "A restored Victorian garden in Saffron Walden with a yew hedge maze. Free to visit and open daily (the maze and walled garden are locked at certain times).",
    url: "https://www.bridgeendgarden.org/",
    embed: true,
    mapTo: "Bridge End Garden, Saffron Walden",
  },
  {
    name: "Saffron Walden Museum",
    distance: "1.5 miles",
    desc: "One of the oldest purpose-built museums in the country, opened in 1835 beside the ruins of the 12th-century Walden Castle.",
    url: "https://www.saffronwaldenmuseum.org/",
    embed: true,
    mapTo: "Saffron Walden Museum",
  },
  {
    name: "Fry Art Gallery",
    distance: "1.5 miles",
    desc: "A free, volunteer-run gallery in Saffron Walden devoted to the Great Bardfield artists, including Edward Bawden and Eric Ravilious. Open seasonally, roughly April to October.",
    url: "https://fryartgallery.org/",
    embed: true,
    mapTo: "Fry Art Gallery, Saffron Walden",
  },
  {
    name: "Linton Zoo",
    distance: "7 miles",
    desc: "A 16-acre conservation zoo in the village of Linton, and a good day out with children.",
    url: "https://lintonzoo.com/",
    mapTo: "Linton Zoo, Cambridgeshire",
  },
  {
    name: "IWM Duxford",
    distance: "7 miles",
    desc: "Britain’s largest aviation museum, with nearly 200 aircraft across historic hangars on a former RAF airfield.",
    url: "https://www.iwm.org.uk/visits/iwm-duxford",
    plate: { src: "/images/classic/duxford-engraving.webp", alt: "An engraving of a Spitfire on the airfield at Duxford" },
    see: [
      "Concorde, which you can walk through",
      "The American Air Museum, with a B-17 and a B-52",
      "Air shows and flying days on the old runway",
    ],
    mapTo: "IWM Duxford",
  },
  {
    name: "Thaxted",
    distance: "9 miles",
    desc: "A small town with a timber-framed 15th-century Guildhall, the grand church of St John the Baptist and John Webb’s Windmill (built 1804, currently closed to visitors for restoration).",
    url: "https://thaxted-pc.gov.uk/tourism/places-to-visit/",
    embed: true,
    plate: { src: "/images/classic/thaxted-engraving.webp", alt: "An engraving of John Webb’s Windmill at Thaxted" },
    see: [
      "The timber-framed Guildhall",
      "The parish church of St John the Baptist",
      "John Webb’s Windmill, from the outside for now",
    ],
    mapTo: "Thaxted Guildhall",
  },
  {
    name: "Cambridge",
    distance: "14 miles",
    desc: "The colleges, the Backs and the river are around 20 minutes by train from Audley End station.",
    url: "https://www.visitcambridge.org/",
    embed: true,
    plate: { src: "/images/classic/cambridge-engraving.webp", alt: "An engraving of King’s College and its chapel in Cambridge" },
    see: [
      "King’s College Chapel",
      "Punting on the River Cam",
      "The Fitzwilliam Museum",
    ],
    mapTo: "King’s College, Cambridge",
  },
];

export const walks: (Place & { source: string })[] = [
  {
    name: "Littlebury Green & Strethall",
    distance: "6.5 miles",
    desc: "A stile-free circular through Littlebury Green and the tiny hamlet of Strethall, partly on the Icknield Way Path.",
    url: "https://www.greatbritishlife.co.uk/magazines/essex/23814568.essex-walk-littlebury-green-strethall/",
    source: "Essex Life",
  },
  {
    name: "Littlebury Green Circular",
    distance: "About 5.5 miles",
    desc: "A loop through the fields and lanes around Littlebury Green, with a route map you can follow on your phone.",
    url: "https://www.alltrails.com/en-gb/trail/england/essex/littlebury-green-circular",
    source: "AllTrails",
  },
  {
    name: "Walks from the village",
    desc: "The parish council’s own suggestions: a loop via Catmere End, Howe Wood and Strethall; a short Littlebury Green loop of a couple of miles; and footpaths into Saffron Walden alongside the Audley End park walls.",
    url: "https://littlebury.org.uk/walking-in-and-around-littlebury/",
    source: "Littlebury Parish Council",
    embed: true,
  },
  {
    name: "Icknield Way Path",
    desc: "One of Britain’s oldest routes passes a few miles west of the village, through Strethall to Great Chesterford, and the Harcamlow Way runs nearby past Audley End.",
    url: "https://icknieldwaypath.co.uk/route/essex/",
    source: "Icknield Way Association",
    embed: true,
  },
];

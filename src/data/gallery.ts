import type { ImageKey } from "./images";

/**
 * Add or remove photos here. `cat` drives the filter buttons.
 * Only the pub's own film stills and stock photos that look like what
 * they're filed under are listed; add the real photography here as it arrives.
 */
export const gallery: { id: ImageKey; cat: string; wide?: boolean }[] = [
  { id: "pubSign", cat: "The pub", wide: true },
  { id: "barRoom", cat: "The pub" },
  { id: "fire", cat: "The pub" },
  { id: "handpump", cat: "The pub" },
  { id: "pints", cat: "Food & drink", wide: true },
  { id: "wine", cat: "Food & drink" },
  { id: "fishChips", cat: "Food & drink" },
  { id: "steak", cat: "Food & drink" },
  { id: "liveMusic", cat: "People & events" },
  { id: "friendsDinner", cat: "People & events" },
  { id: "candlelitParty", cat: "People & events", wide: true },
  { id: "countryside", cat: "Local area", wide: true },
];

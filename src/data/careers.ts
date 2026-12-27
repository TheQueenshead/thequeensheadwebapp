/**
 * CAREERS — current vacancies. While `vacancies` is empty the page shows
 * a "no vacancies right now, but say hello" message. To advertise a job,
 * add an entry like:
 *   {
 *     title: "Chef de Partie",
 *     type: "Full-time · 45 hours",
 *     pay: "£30,000 + tronc",
 *     summary: "One or two sentences about the role.",
 *     responsibilities: ["…", "…"],
 *   },
 */
export type Vacancy = {
  title: string;
  type: string;
  pay: string;
  summary: string;
  responsibilities: string[];
};

// From the pub's Instagram post of 9 December 2026. Take each one out when it is filled.
export const vacancies: Vacancy[] = [
  {
    title: "Bar supervisor",
    type: "Full-time",
    pay: "",
    summary: "You’ll need experience of leading a bar team.",
    responsibilities: [],
  },
  {
    title: "Kitchen assistant",
    type: "",
    pay: "",
    summary: "Help us get the kitchen ready to open.",
    responsibilities: [],
  },
  {
    title: "Housekeeping staff",
    type: "",
    pay: "",
    summary: "Look after our six en-suite bedrooms.",
    responsibilities: [],
  },
];

/** Why work here — only list benefits the pub actually offers. The box is
 * hidden while this is empty. */
export const perks: string[] = [];

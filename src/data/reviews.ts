// Third-party reviews quoted verbatim from Aaben's public review feeds
// (Google, Houzz, BBB) as shown on aaben.com, crawled 2026-11-28.
// Do not edit the wording. Add new reviews here with source and date.

export type Review = {
  quote: string;
  author: string;
  source: "Google" | "Houzz" | "BBB";
  date?: string; // ISO date when the feed showed one
};

export const reviews: Review[] = [
  {
    quote: "From start to finish Aaben has been exceptional to deal with. Ben and Cory were professional and very communicative and our installers, Don and Derrick, were truly amazing and so talented at the work they do. I cannot believe how well our patio door turned out, it is better than I could have imagined.",
    author: "R. MacDonnell",
    source: "Google",
    date: "2026-10-06",
  },
  {
    quote: "We had a problematic patio door and two windows. Aaben were professional and communicative at all steps, giving us a step by step for what was wrong, the fix and went above and beyond, replacing rotted wood, installing the door and windows and making it all look brand new. The installing carpenters tidied up, leaving everything in a way that the only way to tell was the brand new door, windows and gorgeous trim work.",
    author: "R. Johnston",
    source: "Google",
    date: "2026-08-31",
  },
  {
    quote: "We had an excellent experience with Aaben, we had continuity of service with the same team doing the install across the 4 days. We are extremely happy with the new windows and would definitely recommend Aaben",
    author: "L. Esau",
    source: "Google",
    date: "2026-10-16",
  },
  {
    quote: "The new door installation was seamless. It looks fabulous and operates smoothly. Matt and Taylor were friendly and professional. When it's time to replace another door or window, I'll return to Aaben.",
    author: "D. Crowder",
    source: "Google",
    date: "2026-10-22",
  },
  {
    quote: "The wait was worth it. Matt and Taylor arrived to replace a custom patio window; which turned out to be a task more complicated than originally planned. Their professionalism was outstanding. I would seriously ask only for these two tradesmen again to do anything with the house in the future.",
    author: "G. Connolly",
    source: "Google",
    date: "2026-10-16",
  },
  {
    quote: "Another great experience with Aaben. Installed a new front door, and Kaj helped us find an option that was within our budget. The installers are top notch, they know their craft. Thanks Aaben!",
    author: "Google reviewer",
    source: "Google",
  },
  {
    quote: "The installation team was quiet, tidy and respectful - a huge plus, as I work from home.",
    author: "Google reviewer",
    source: "Google",
  },
  {
    quote: "We recently completed our fourth or fifth contract with Aaben. In total we replaced our windows: Living Room, Family Room, Patio Door, 2 Kitchen windows, 2 bedroom windows, 2 bathroom windows, 2 Dining Room windows, Laundry Room and 3 Basement windows. We have been, and obviously are very satisfied.",
    author: "R. Pettis",
    source: "Google",
    date: "2026-01-13",
  },
  {
    quote: "Our experience with Aaben Widows has been excellent. We had to replace a large section of the windows of the cathedral-shaped back of our house. Aaben was able to offer a wood-clad vinyl product that, after staining, matches the remaining wood-framed windows perfectly, and at a reasonable price. The installation process was very efficient, much smoother than we feared. No regrets whatsoever!",
    author: "M. (michel416)",
    source: "Houzz",
  },
  {
    quote: "I would recommend Aaben to anyone. Their people are friendly, knowledgeable and professional. They have always gone above and beyond for me when installing windows. Their windows solved my condensation problems and as a promised bonus they reduced road noises.",
    author: "B. Wenzl",
    source: "Google",
    date: "2025-09-11",
  },
  {
    quote: "Work was done on time, on budget and great installers to work with.",
    author: "H.",
    source: "Houzz",
    date: "2026-08-31",
  },
  {
    quote: "Aaben did multiple measurements to make sure that the windows we ordered were accurate.",
    author: "Google reviewer",
    source: "Google",
  },
];

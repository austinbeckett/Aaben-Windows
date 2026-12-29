// Manufacturer logos, each with the height (px) that makes them look the same
// size side by side. Names and links come from `partners` in site.ts.
import type { ImageMetadata } from "astro";
import { partners, type PartnerKey } from "./site";
import lepage from "../assets/logos/lepage.png";
import eurovinyl from "../assets/logos/eurovinyl-clear.png";
import vinylbilt from "../assets/logos/vinylbilt.svg";
import standard from "../assets/logos/standard-doors.png";
import entryguard from "../assets/logos/entryguard.png";
import novatech from "../assets/logos/novatech.png";
import velux from "../assets/logos/velux.svg";

const logos: Record<PartnerKey, { src: ImageMetadata; h: number }> = {
  lepage: { src: lepage, h: 36 },
  eurovinyl: { src: eurovinyl, h: 40 },
  vinylbilt: { src: vinylbilt, h: 36 },
  standard: { src: standard, h: 32 },
  entryguard: { src: entryguard, h: 38 },
  novatech: { src: novatech, h: 22 },
  velux: { src: velux, h: 28 },
};

export const maker = (key: PartnerKey) => ({ ...logos[key], name: partners[key].name, url: partners[key].url });
/** Every manufacturer, in the order the homepage shows them. */
export const makers = (Object.keys(logos) as PartnerKey[]).map(maker);

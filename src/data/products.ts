import type { ImageMetadata } from "astro";
import type { PartnerKey } from "./site";

import awningPic from "../assets/scraped/Awning-Pic.jpg";
import casementPic from "../assets/scraped/Casement-pic.jpg";
import hungPic from "../assets/scraped/Hung-pic.jpg";
import sliderPic from "../assets/scraped/Window-Slider-pic.jpg";
import fixedPic from "../assets/scraped/Fixed-pic.jpg";
import tiltTurnPic from "../assets/scraped/Tilt-Turn-pic.jpg";
import frenchCasementPic from "../assets/scraped/inswing-French-pic.jpg";
import slidingDoorPic from "../assets/scraped/sliding-door-pic.jpg";
import tiltTurnDoorPic from "../assets/scraped/Tilt-Turn-Door.jpg";
import entryDoorPic from "../assets/scraped/Entry-Door.jpg";
import frenchDoorPic from "../assets/scraped/French-Doors.jpg";
import nhpDoorPic from "../assets/scraped/NHP-Door-pic.jpg";

// The line drawing used for each style (see components/StyleDrawing.astro).
export type Diagram =
  | "awning" | "casement" | "hung" | "slider" | "fixed" | "tilt-turn" | "french-casement"
  | "sliding-door" | "tilt-turn-door" | "entry-door" | "french-door" | "nhp-door";

export type LearnMore = { label: string; href: string };

export type Product = {
  slug: string;
  category: "windows" | "doors";
  name: string;
  shortName: string;
  diagram: Diagram;
  summary: string;
  body: string[];
  image: ImageMetadata;
  imageAlt: string;
  partners: PartnerKey[];
  learnMore: LearnMore[];
  seoTitle: string;
  seoDescription: string;
};

export const windows: Product[] = [
  {
    slug: "awning-windows-2",
    category: "windows",
    name: "Awning windows",
    shortName: "Awning",
    diagram: "awning",
    summary: "Hinged at the top, they open at the bottom, so they ventilate even when it's raining.",
    body: [
      "Awning windows are one of the most efficient operating windows. They're hinged at the top and swing open at the bottom, so you get fresh air even in the rain.",
      "You'll often see them in bathrooms, over the kitchen sink, and above or below a picture window.",
    ],
    image: awningPic,
    imageAlt: "Awning window opened outward at the bottom",
    partners: ["eurovinyl", "vinylbilt", "lepage"],
    learnMore: [
      { label: "Euro Vinyl PVC awning windows", href: "https://evw.ca/aspekt-1800-system/" },
      { label: "Vinylbilt PVC awning windows", href: "https://www.vinylbilt.com/windows/awning/" },
      { label: "Lepage Millwork wood and aluminum-clad wood awning windows", href: "https://www.lepagemillwork.com/en-ca/windows-and-doors/wood-collection/windows/awning-window/" },
    ],
    seoTitle: "Awning Windows | Ventilation & Weather Protection | Aaben",
    seoDescription: "Awning windows open at the bottom for ventilation, even in the rain. Supplied and installed in Kingston by Aaben's own carpenters.",
  },
  {
    slug: "casement-windows-2",
    category: "windows",
    name: "Casement windows",
    shortName: "Casement",
    diagram: "casement",
    summary: "Hinged at the side and cranked open like a door, for wide ventilation and a tight seal.",
    body: [
      "A casement window is hinged on one side and opens outward like a door, usually with a crank or handle, so it can swing fully open and catch breezes that other window types miss.",
      "When it's closed, the sash presses tightly against the frame. That seal cuts air leakage and helps energy efficiency.",
      "With no meeting rail like a double-hung window, casements give an unobstructed view. They suit modern and traditional homes alike, and they're easy to operate in hard-to-reach spots such as over a kitchen sink.",
    ],
    image: casementPic,
    imageAlt: "Casement window swung open from its side hinge",
    partners: ["eurovinyl", "vinylbilt", "lepage"],
    learnMore: [
      { label: "Euro Vinyl PVC casement windows", href: "https://evw.ca/aspekt-1800-system/" },
      { label: "Vinylbilt PVC casement windows", href: "https://www.vinylbilt.com/windows/casement/" },
      { label: "Lepage Millwork wood and aluminum-clad wood casement windows", href: "https://www.lepagemillwork.com/en-ca/windows-and-doors/wood-collection/windows/casement-window/" },
    ],
    seoTitle: "Casement Windows | Classic Style & Energy Efficiency | Aaben",
    seoDescription: "Casement windows open wide and seal tight. Choose PVC, wood or aluminum-clad wood, installed in Kingston by Aaben's own carpenters.",
  },
  {
    slug: "hung-windows",
    category: "windows",
    name: "Hung windows",
    shortName: "Hung",
    diagram: "hung",
    summary: "Sashes that slide up and down. Double-hung windows move both sashes, single-hung only the bottom one.",
    body: [
      "On a double-hung window, both the upper and lower sashes slide up and down. With both open, warm air escapes at the top while cooler air comes in at the bottom.",
      "On a single-hung window, only the bottom sash opens and the top stays fixed. The insect screen usually covers just the bottom half.",
      "Springs or weights hold the sashes at any height for smooth operation. Many models also tilt in, so you can clean the outside glass from inside.",
    ],
    image: hungPic,
    imageAlt: "Double-hung window with upper and lower sashes",
    partners: ["eurovinyl", "vinylbilt", "lepage"],
    learnMore: [
      { label: "Euro Vinyl PVC hung windows", href: "https://evw.ca/700-system/" },
      { label: "Vinylbilt PVC hung windows", href: "https://www.vinylbilt.com/windows/double-hung/" },
      { label: "Lepage Millwork wood and aluminum-clad wood hung windows", href: "https://www.lepagemillwork.com/en-ca/windows-and-doors/wood-collection/windows/hung-window/" },
    ],
    seoTitle: "Hung Windows | Traditional & Versatile Window Style | Aaben",
    seoDescription: "Single- and double-hung windows for Kingston homes, with tilt-in sashes for easy cleaning. Installed by Aaben's own carpenters.",
  },
  {
    slug: "side-sliding-windows",
    category: "windows",
    name: "Side sliding windows",
    shortName: "Side sliding",
    diagram: "slider",
    summary: "Two sashes side by side. One or both glide open, and they tilt in or lift out for cleaning.",
    body: [
      "Every side sliding window has two sashes mounted side by side. On a double slider, both sashes move. On a single slider, one glides and the other stays fixed.",
      "Depending on the model, the sashes either tilt into the room or lift out for cleaning.",
    ],
    image: sliderPic,
    imageAlt: "Side sliding window with two sashes",
    partners: ["eurovinyl", "vinylbilt"],
    learnMore: [
      { label: "Euro Vinyl PVC side sliding windows", href: "https://evw.ca/700-system/" },
      { label: "Vinylbilt PVC side sliding windows", href: "https://www.vinylbilt.com/windows/double-tilt-slider/" },
    ],
    seoTitle: "Side Sliding Windows | Easy to Operate & Space-Saving | Aaben",
    seoDescription: "Single and double side sliding windows that tilt in or lift out for cleaning. Supplied and installed in Kingston by Aaben.",
  },
  {
    slug: "picture-fixed-windows",
    category: "windows",
    name: "Picture and fixed windows",
    shortName: "Picture & fixed",
    diagram: "fixed",
    summary: "Windows that don't open, for the biggest glass and the best views. Often paired with operating windows.",
    body: [
      "Picture and fixed windows don't open. They allow large panes and beautiful views, and are often mulled together with operating windows in one assembly.",
      "A picture window has its glass set directly into the frame, so there's less frame and more glass. A fixed window has its glass set in a sash, so its sightlines match the operating windows beside it.",
    ],
    image: fixedPic,
    imageAlt: "Large fixed picture window",
    partners: ["vinylbilt", "lepage"],
    learnMore: [
      { label: "Vinylbilt PVC fixed windows", href: "https://www.vinylbilt.com/windows/high-profile-fixed/" },
      { label: "Vinylbilt PVC picture windows", href: "https://www.vinylbilt.com/windows/low-profile-fixed/" },
      { label: "Lepage Millwork wood and aluminum-clad wood fixed and picture windows", href: "https://www.lepagemillwork.com/en-ca/windows-and-doors/wood-collection/windows/direct-set/" },
    ],
    seoTitle: "Picture & Fixed Windows | Unobstructed Views & Natural Light | Aaben",
    seoDescription: "Picture and fixed windows for more glass and less frame. Supplied and installed in Kingston by Aaben's own carpenters.",
  },
  {
    slug: "tilt-turn-windows",
    category: "windows",
    name: "Tilt and turn windows",
    shortName: "Tilt & turn",
    diagram: "tilt-turn",
    summary: "One handle, two ways to open: tilt in at the top for air, or swing in like a door.",
    body: [
      "Common in Europe, a tilt and turn window opens two ways. It tilts in at the top for secure, weather-protected ventilation, or swings into the room from its side hinge for cleaning, emergency exit or maximum airflow.",
      "A single handle does both: turn it 90 degrees to tilt and 180 degrees to swing. A multi-point lock seals the window tightly when closed, for strong thermal and sound insulation.",
    ],
    image: tiltTurnPic,
    imageAlt: "Tilt and turn window tilted open at the top",
    partners: ["eurovinyl"],
    learnMore: [{ label: "Euro Vinyl PVC tilt and turn windows", href: "https://evw.ca/4500-system/" }],
    seoTitle: "Tilt & Turn Windows | Easy to Clean & Energy-Efficient | Aaben",
    seoDescription: "Tilt and turn windows tilt in for air or swing in for cleaning, with multi-point locking. Installed in Kingston by Aaben.",
  },
  {
    slug: "french-casement-windows",
    category: "windows",
    name: "Inswing French casement windows",
    shortName: "French casement",
    diagram: "french-casement",
    summary: "Two sashes that swing into the room like French doors, for a European look and a wide-open view.",
    body: [
      "An inswing French casement has two hinged sashes that open into the room, like French doors. It's ideal where there's little clearance outside, or when you want a more European look.",
      "It runs on butt hinges, often with a friction stay or restrictor arm to control the swing, and surface-mounted two-point locking hardware. It's easy to clean and doubles as an emergency exit.",
    ],
    image: frenchCasementPic,
    imageAlt: "Inswing French casement window with two sashes open",
    partners: ["lepage"],
    learnMore: [
      { label: "Lepage Millwork wood and aluminum-clad wood inswing French casement", href: "https://www.lepagemillwork.com/en-ca/windows-and-doors/wood-collection/windows/inswing-french-casement-window/" },
    ],
    seoTitle: "French Casement Windows | Elegant & Functional | Aaben",
    seoDescription: "Inswing French casement windows from Lepage Millwork, with two sashes that open fully into the room. Installed in Kingston by Aaben.",
  },
];

export const doors: Product[] = [
  {
    slug: "entry-doors",
    category: "doors",
    name: "Entry doors",
    shortName: "Entry",
    diagram: "entry-door",
    summary: "Steel, fiberglass, wood or aluminum-clad wood front doors, with the latest colours, glass and hardware.",
    body: [
      "Make a great first impression and add curb appeal with a new entry door system. We carry the latest colours, hardware and styles to give your home the distinction it deserves.",
      "Want to see it first? Design your door online with the entrance door designer, then bring your idea to us for a free estimate.",
    ],
    image: entryDoorPic,
    imageAlt: "New entry door with sidelights",
    partners: ["standard", "entryguard", "lepage"],
    learnMore: [
      { label: "Steel entry doors (Standard Doors)", href: "https://www.standarddoors.com/products/sophistica/" },
      { label: "Fiberglass entry doors (Entryguard)", href: "https://entryguarddoors.com/entry-doors/fiberglass-doors/" },
      { label: "Wood and aluminum-clad wood entry doors (Lepage Millwork)", href: "https://www.lepagemillwork.com/en-ca/windows-and-doors/wood-collection/wood-collection-doors/entry-door/" },
    ],
    seoTitle: "Front Doors in Kingston | Aaben Windows & Doors",
    seoDescription: "Front and entry doors in Kingston from Aaben. Steel, fiberglass and wood doors to match your home, installed by our own carpenters.",
  },
  {
    slug: "sliding-doors",
    category: "doors",
    name: "Sliding patio doors",
    shortName: "Sliding patio",
    diagram: "sliding-door",
    summary: "Two or more full-glass panels, available in slimline, French-look and lift-and-slide styles.",
    body: [
      "Sliding doors have two or more full glass panels for big areas of glass. They come with slimline stiles and rails, or with a French door look.",
      "They work as standard sliding panels, or as lift-and-slide doors, which lift slightly before gliding across.",
    ],
    image: slidingDoorPic,
    imageAlt: "Sliding patio door opening onto a deck",
    partners: ["eurovinyl", "standard", "lepage"],
    learnMore: [
      { label: "Euro Vinyl PVC sliding doors", href: "https://evw.ca/evolution-system/" },
      { label: "Standard Doors PVC sliding doors", href: "https://www.standarddoors.com/" },
      { label: "Lepage Millwork wood and aluminum-clad wood sliding doors", href: "https://www.lepagemillwork.com/en-ca/windows-and-doors/wood-collection/wood-collection-doors/patio-door/" },
      { label: "Lepage Millwork lift-and-slide doors", href: "https://www.lepagemillwork.com/en-ca/windows-and-doors/wood-collection/wood-collection-doors/lift-and-slide-door/" },
    ],
    seoTitle: "Patio Doors in Kingston | Aaben Windows & Doors",
    seoDescription: "Sliding and lift-and-slide patio doors installed in Kingston by Aaben's own carpenters. Smooth operation and large glass areas.",
  },
  {
    slug: "french-doors",
    category: "doors",
    name: "French, terrace and garden doors",
    shortName: "French & garden",
    diagram: "french-door",
    summary: "Swinging full-height glass doors in two or more panels, up to a 10-panel bifold that folds out of the way.",
    body: [
      "Whatever you call them, these are swinging doors with full-height glass in two or more panels, usually at the back of the house opening onto a deck or patio. They can be hinged several ways and built from a range of materials.",
      "Want a door of up to ten panels that folds all the way out of the way? We do that too, with bifold doors.",
    ],
    image: frenchDoorPic,
    imageAlt: "Pair of French doors with full-height glass",
    partners: ["standard", "entryguard", "lepage"],
    learnMore: [
      { label: "Steel French doors (Standard Doors)", href: "https://www.standarddoors.com/products/sophistica/" },
      { label: "Fiberglass French doors (Entryguard)", href: "https://entryguarddoors.com/entry-doors/fiberglass-doors/" },
      { label: "Wood and aluminum-clad wood French doors (Lepage Millwork)", href: "https://www.lepagemillwork.com/en-ca/windows-and-doors/wood-collection/wood-collection-doors/french-door/" },
      { label: "Wood and aluminum-clad wood bifold doors (Lepage Millwork)", href: "https://www.lepagemillwork.com/en-ca/windows-and-doors/wood-collection/wood-collection-doors/bi-fold-door/" },
    ],
    seoTitle: "French Doors | Elegant Terrace & Garden Doors | Aaben",
    seoDescription: "French, terrace, garden and bifold doors with full-height glass. Supplied and installed in Kingston by Aaben's own carpenters.",
  },
  {
    slug: "tilt-turn-doors",
    category: "doors",
    name: "Tilt and turn doors",
    shortName: "Tilt & turn",
    diagram: "tilt-turn-door",
    summary: "One handle, two ways to open: tilt in at the top for air, or swing in for access.",
    body: [
      "A tilt and turn door is a hinged door that opens on two axes. It tilts in from the top for ventilation, and swings into the room for access and easy cleaning.",
      "Specially designed hardware controls both, all from a single handle.",
    ],
    image: tiltTurnDoorPic,
    imageAlt: "Tilt and turn door",
    partners: ["eurovinyl"],
    learnMore: [{ label: "Euro Vinyl PVC tilt and turn doors", href: "https://evw.ca/4500-system/" }],
    seoTitle: "Tilt & Turn Doors | Versatile & Energy-Efficient | Aaben",
    seoDescription: "Tilt and turn doors tilt in for ventilation and swing in for access, all from one handle. Installed in Kingston by Aaben.",
  },
  {
    slug: "high-performance-doors",
    category: "doors",
    name: "High-performance doors",
    shortName: "High performance",
    diagram: "nhp-door",
    summary: "The Novatech NHP steel door system: inspired by European design, built for the Canadian winter.",
    body: [
      "A new generation of steel doors. The Novatech High Performance (NHP) door system, from our partners at Novatech and Entryguard, takes its cue from European design and is built for the harsh Canadian winter and higher energy-performance ratings.",
      "Aaben is excited to carry it.",
    ],
    image: nhpDoorPic,
    imageAlt: "Novatech NHP high-performance entry door",
    partners: ["novatech", "entryguard"],
    learnMore: [{ label: "The Novatech NHP door system", href: "https://www.groupenovatech.com/en_canada_west/high-performance-system" }],
    seoTitle: "High-Performance Doors | Energy-Efficient & Durable | Aaben",
    seoDescription: "The Novatech NHP high-performance door system, built for Canadian winters. Supplied and installed in Kingston by Aaben.",
  },
];

export const windowMaterials = "uPVC, wood, aluminum-clad wood and aluminum-clad uPVC";

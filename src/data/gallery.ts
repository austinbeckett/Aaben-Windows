// Aaben project photos (from the aaben.com photo gallery).
import type { ImageMetadata } from "astro";
import bathroom from "../assets/scraped/bathroom-windows-1-e1698779131631.jpg";
import kitchen from "../assets/scraped/kitchen-windows-doors-1-e1685479097147.jpg";
import dining from "../assets/scraped/kitchen-windows-doors-2-1-e1698779101558.jpg";
import limestoneGable from "../assets/photos/limestone-gable-arched-windows.jpg";
import stoneTimber from "../assets/photos/stone-timber-home-black-entry.jpg";
import shingleSnow from "../assets/photos/shingle-home-winter-dusk.jpg";
const files = import.meta.glob<{ default: ImageMetadata }>("../assets/scraped/aaben-windows-doors-portfoilio*.jpg", { eager: true });
const alts: Record<string, string> = {
  "aaben-windows-doors-portfoilio.jpg": "White entry door with sidelights and decorative glass",
  "aaben-windows-doors-portfoilio_2.jpg": "Home addition with new windows, and an Aaben truck in the driveway",
  "aaben-windows-doors-portfoilio_3.jpg": "Sunroom with a wall of gable windows and cedar framing",
  "aaben-windows-doors-portfoilio_4.jpg": "Wall of sliding windows looking out over the lake",
  "aaben-windows-doors-portfoilio_5.jpg": "Stucco house with dark-framed windows",
  "aaben-windows-doors-portfoilio_6.jpg": "Bright yellow front door on a log home",
  "aaben-windows-doors-portfoilio_7.jpg": "Picture window and arched window framing a lake view",
  "aaben-windows-doors-portfoilio_8.jpg": "Brick home with new white windows",
  "aaben-windows-doors-portfoilio_9.jpg": "Brick two-storey home with new white windows throughout",
  "aaben-windows-doors-portfoilio_10.jpg": "Red brick home with an arched bay of new windows",
  "aaben-windows-doors-portfoilio_11.jpg": "Navy blue entry door in a painted brick wall",
  "aaben-windows-doors-portfoilio_12.jpg": "Awning window in a sunlit corner",
  "aaben-windows-doors-portfoilio_13.jpg": "Bow window with wood interior trim",
  "aaben-windows-doors-portfoilio_14.jpg": "Wood entry door in a brick doorway",
  "aaben-windows-doors-portfoilio_15.jpg": "Wood entry door set in a stone wall",
  "aaben-windows-doors-portfoilio_16.jpg": "Sliding patio door opening onto a deck",
  "aaben-windows-doors-portfoilio_17.jpg": "Red French door with a transom of windows",
  "aaben-windows-doors-portfoilio_18.jpg": "Three new windows with grilles in a brick wall",
  "aaben-windows-doors-portfoilio_19.jpg": "Interior view of three new windows with grilles",
  "aaben-windows-doors-portfoilio_20.jpg": "Grey house with a turret of new windows",
  "aaben-windows-doors-portfoilio_21.jpg": "Curved bay of windows seen from inside",
  "aaben-windows-doors-portfoilio_22.jpg": "Large sliding windows in a cedar-clad wall",
  "aaben-windows-doors-portfoilio_23.jpg": "Modern black entry door with a stone surround",
  "aaben-windows-doors-portfoilio_24.jpg": "Wood-tone entry door against dark green siding",
  "aaben-windows-doors-portfoilio_25.jpg": "Rear of a stone home with many new windows",
  "aaben-windows-doors-portfoilio_26.jpg": "Casement window open on a snowy day",
  "aaben-windows-doors-portfoilio_27.jpg": "Dark-framed casement window in a limestone wall",
  "aaben-windows-doors-portfoilio_28.jpg": "New window in grey siding",
  "aaben-windows-doors-portfoilio_29.jpg": "Two new windows in grey siding",
  "aaben-windows-doors-portfoilio_30.jpg": "Red entry door with decorative glass in a brick porch",
  "aaben-windows-doors-portfoilio_31.jpg": "Stucco home with bay windows",
  "aaben-windows-doors-portfoilio_32.jpg": "Stucco home with new windows and a bay",
  "aaben-windows-doors-portfoilio_33.jpg": "Bay of double-hung windows in a living room",
  "aaben-windows-doors-portfoilio_34.jpg": "White casement windows set in a limestone wall",
  "aaben-windows-doors-portfoilio_35.jpg": "Two windows in a limestone wall",
  "aaben-windows-doors-portfoilio_36.jpg": "New window in a brick wall under the eaves",
  "aaben-windows-doors-portfoilio_37.jpg": "Corner windows looking out on the garden",
  "aaben-windows-doors-portfoilio_38.jpg": "Dark arched-top window in red brick",
  "aaben-windows-doors-portfoilio_39.jpg": "Black entry door with a fieldstone surround",
  "aaben-windows-doors-portfoilio_40.jpg": "Dormer windows being installed on a roof",
  "aaben-windows-doors-portfoilio_41.jpg": "Red brick bay with new white windows",
  "aaben-windows-doors-portfoilio_42.jpg": "Dark entry door in a stone porch",
  "aaben-windows-doors-portfoilio_43.jpg": "Close-up of new window grilles",
  "aaben-windows-doors-portfoilio_44.jpg": "Navy blue entry door with sidelights",
  "aaben-windows-doors-portfoilio_45.jpg": "New basement window",
  "aaben-windows-doors-portfoilio_46.jpg": "Kitchen with new windows"
};
const order = ["aaben-windows-doors-portfoilio.jpg", "aaben-windows-doors-portfoilio_2.jpg", "aaben-windows-doors-portfoilio_3.jpg", "aaben-windows-doors-portfoilio_4.jpg", "aaben-windows-doors-portfoilio_5.jpg", "aaben-windows-doors-portfoilio_6.jpg", "aaben-windows-doors-portfoilio_7.jpg", "aaben-windows-doors-portfoilio_8.jpg", "aaben-windows-doors-portfoilio_9.jpg", "aaben-windows-doors-portfoilio_10.jpg", "aaben-windows-doors-portfoilio_11.jpg", "aaben-windows-doors-portfoilio_12.jpg", "aaben-windows-doors-portfoilio_13.jpg", "aaben-windows-doors-portfoilio_14.jpg", "aaben-windows-doors-portfoilio_15.jpg", "aaben-windows-doors-portfoilio_16.jpg", "aaben-windows-doors-portfoilio_17.jpg", "aaben-windows-doors-portfoilio_18.jpg", "aaben-windows-doors-portfoilio_19.jpg", "aaben-windows-doors-portfoilio_20.jpg", "aaben-windows-doors-portfoilio_21.jpg", "aaben-windows-doors-portfoilio_22.jpg", "aaben-windows-doors-portfoilio_23.jpg", "aaben-windows-doors-portfoilio_24.jpg", "aaben-windows-doors-portfoilio_25.jpg", "aaben-windows-doors-portfoilio_26.jpg", "aaben-windows-doors-portfoilio_27.jpg", "aaben-windows-doors-portfoilio_28.jpg", "aaben-windows-doors-portfoilio_29.jpg", "aaben-windows-doors-portfoilio_30.jpg", "aaben-windows-doors-portfoilio_31.jpg", "aaben-windows-doors-portfoilio_32.jpg", "aaben-windows-doors-portfoilio_33.jpg", "aaben-windows-doors-portfoilio_34.jpg", "aaben-windows-doors-portfoilio_35.jpg", "aaben-windows-doors-portfoilio_36.jpg", "aaben-windows-doors-portfoilio_37.jpg", "aaben-windows-doors-portfoilio_38.jpg", "aaben-windows-doors-portfoilio_39.jpg", "aaben-windows-doors-portfoilio_40.jpg", "aaben-windows-doors-portfoilio_41.jpg", "aaben-windows-doors-portfoilio_42.jpg", "aaben-windows-doors-portfoilio_43.jpg", "aaben-windows-doors-portfoilio_44.jpg", "aaben-windows-doors-portfoilio_45.jpg", "aaben-windows-doors-portfoilio_46.jpg"];
// The three "Inspiration" photos from the old aaben.com homepage slider.
const inspiration = [
  { src: bathroom, alt: "Bathroom with a clawfoot tub, a skylight and black-framed windows" },
  { src: kitchen, alt: "Kitchen with skylights in a wood ceiling and a wide picture window" },
  { src: dining, alt: "Bright dining area opening through French doors onto a deck" },
];
export const projectPhotos = [
  { src: limestoneGable, alt: "Round window above a pair of arched navy blue windows in a limestone gable" },
  { src: stoneTimber, alt: "Stone and timber-frame home with a black craftsman entry door, sidelights and black-framed windows" },
  { src: shingleSnow, alt: "Cedar-shingled home in the snow at dusk, with white grille windows glowing from inside" },
  ...order.map((name) => {
    const mod = files[`../assets/scraped/${name}`];
    if (!mod) throw new Error(`Missing gallery photo ${name}`);
    return { src: mod.default, alt: alts[name] ?? "Aaben window and door project" };
  }),
  ...inspiration,
];

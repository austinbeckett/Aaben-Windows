---
name: Aaben Windows and Doors
description: Liquid glass held up to a fixed Kingston sky, in the blue, green and gold of the Aaben logo.
colors:
  sky-50: "#eaf6fc"
  sky-100: "#d7effa"
  sky-200: "#b8e3f6"
  sky-300: "#93d6f2"
  sky-400: "#72c5e2"
  sky-500: "#4aa9cc"
  sky-600: "#2f8bb0"
  green-950: "#0d2a1d"
  green-900: "#153a29"
  green-800: "#1d4f37"
  green-700: "#275f44"
  green-100: "#e0eee6"
  gold-600: "#96844f"
  gold-500: "#ad9c67"
  gold-400: "#c3b27c"
  ink: "#14241b"
  ink-soft: "#33473c"
  white: "#ffffff"
  error: "#9e2318"
  error-bg: "#fdecea"
typography:
  display:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.5rem + 3.4vw, 4.25rem)"
    fontWeight: 680
    lineHeight: 1.06
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2.2vw, 3rem)"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1vw, 1.875rem)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title-sm:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 650
    lineHeight: 1.4
  button:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 650
    lineHeight: 1.2
rounded:
  xs: "6px"
  sm: "12px"
  md: "16px"
  menu: "20px"
  tile: "12px"
  card: "24px"
  lg: "28px"
  pill: "999px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.5rem"
  "6": "2rem"
  "7": "3rem"
  "8": "4rem"
  "9": "6rem"
  section: "clamp(3.5rem, 2rem + 4vw, 6.5rem)"
  gutter: "clamp(1rem, 0.5rem + 2.5vw, 3rem)"
  wrap: "82rem"
components:
  button-primary:
    backgroundColor: "{colors.green-800}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.6rem"
    height: "3.25rem"
  button-glass:
    backgroundColor: "{colors.white}"
    textColor: "{colors.green-900}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.6rem"
    height: "3.25rem"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1rem"
    height: "3.25rem"
  glass-panel:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "clamp(1.75rem, 1rem + 3vw, 3.5rem)"
  review-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "2rem"
  header-bar:
    backgroundColor: "{colors.white}"
    textColor: "{colors.green-900}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 0.6rem 0.5rem 1.85rem"
    height: "4.75rem"
  nav-link-current:
    backgroundColor: "{colors.sky-300}"
    textColor: "{colors.green-900}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 0.9rem"
---

# Design System: Aaben Windows and Doors

## Overview

**Creative North Star: "Glass Held Up to the Sky"**

A window company's site made of the thing it sells. Every surface is a pane of liquid glass, frosted white, specular at the top edge and softly shadowed in green, floating over one continuous sky that never scrolls away. The sky is Aaben's own cloud photograph drifting slowly over a vertical gradient of the logo blues. Work is seen through the glass: install photos sit inside glass bezels, styles are drawn as windows with the sky showing through the gap.

The mood is light, airy and premium without gloss for its own sake. Deep forest green carries all type and the primary actions, which read as polished green gems. Gold is the rarest colour on the page: a hairline rim on three surfaces and a thin underline on links, nothing more. Corners are soft and concentric; controls are pills. Motion is slow and weighted, and everything that moves stops under reduced motion.

The system rejects the flat white contractor template and the dark navy header. Depth comes from glass over sky, never from a solid page colour.

**Key Characteristics:**
- One fixed sky layer behind every page; content panels are glass over it, never opaque cards on a page background.
- Forest green for type and primary actions; sky blue for current, hover and focus states; gold for three rims and hairline marks only.
- Concentric nested corners everywhere a frame holds an image.
- Pills for every control: header bar, nav links, buttons, the slideshow pause control.
- Liquid refraction on Chromium, blur-and-saturate glass elsewhere, opaque white under reduced transparency.

## Colors

A sky palette from the Aaben logo: blues for atmosphere and state, forest green for voice, muted gold as a rare rim.

### Primary
- **Forest Gem Green** (green-800): the primary action colour (filled gem buttons, form submit, step counters, tick discs), link text, focus outlines, selection, caret and accent colour.
- **Deep Canopy Green** (green-900): every heading and most interface text on glass: nav links, labels, card names.
- **Night Pine** (green-950): the darkest text, used for ledes and labels sitting directly on the sky where contrast must hold over blue, and for link hover.
- **Moss Green** (green-700): secondary green for the hero subline, inline icons and list markers.

### Secondary
- **Logo Sky** (sky-300) and **Clear Sky** (sky-400): the sky gradient's middle, the html fallback background, current-page and hover tints at 30 to 45 percent alpha, the open gap in style drawings, focus halos on inputs (sky-300 at 0.7).
- **Deep Sky** (sky-500, sky-600): scrollbar thumb, style-drawing hover, input hover border.
- **Pale Sky** (sky-50 to sky-200): the lower sky gradient, drawing glass lights, image placeholders, footer secondary text on green.

### Tertiary
- **Rim Gold** (gold-500, with gold-400 and gold-600 in the rim gradient): the hairline gold rim, link underlines, breadcrumb separators. Never a fill, never body text.

### Neutral
- **Ink** (ink): body copy.
- **Soft Ink** (ink-soft): secondary copy, ledes on glass, captions, breadcrumbs.
- **White** (white): glass fills (as alpha gradients from 0.2 to 0.86), drawing frames, button text on green.
- **Pale Leaf** (green-100): rare tinted surface.
- **Error Red** (error) on **Error Blush** (error-bg): field errors and form status only.
- Dividers are green-tinted hairlines (rgb(29 79 55 / 0.12)) on light glass and white at 0.12 on the green footer.

### Named Rules
**The Three Rims Rule.** The gold rim appears on exactly three surfaces: the header bar, the hero arch bezel, and the warranty document (on the homepage and the warranty page). Every other ring, divider and border is white or green-tinted. Adding a fourth gold rim breaks the rule.

**The Green Voice Rule.** All type is green or green-black ink. Sky blue is a state colour (current, hover, focus) and an atmosphere, never a text colour on light glass.

## Typography

**Display Font:** Hanken Grotesk Variable (with ui-sans-serif, system-ui)
**Body Font:** Hanken Grotesk Variable

**Character:** One grotesk at every size, set large and tight in the headings (negative tracking down to -0.038em, weights 650 to 680) and open in the body (1.6 line height). Variable weights carry the hierarchy: 560 for nav and secondary emphasis, 600 to 650 for labels and buttons, 680 for the H1.

### Hierarchy
- **Display** (680, clamp 2.5rem to 4.25rem, 1.06): the H1 on every page, max 15 to 18ch.
- **Headline** (650, clamp 2rem to 3rem, 1.06): section H2s.
- **Title** (650, clamp 1.5rem to 1.875rem, 1.2): H3s, the hero subline, warranty pull quote (at 560 and 1.35), form headings.
- **Title Small** (650, 1.3125rem, 1.3): H4s, card and step titles, mullion row labels.
- **Lede** (400, 1.3125rem, 1.5): intro paragraphs, max 40ch, in soft ink on glass or night pine on sky.
- **Body** (400, 1.125rem, 1.6): running text; long-form prose capped at 68ch. Dense secondary copy drops to 1rem.
- **Label** (650, 0.9375rem): form labels, breadcrumbs, footer column titles, fine print. No uppercase, no added tracking.

### Named Rules
**The No Kicker Rule.** No eyebrow, kicker or small label sits above a heading. Sections open on the heading itself.

**The Plain Prose Rule.** Prose uses no em or en dashes. Facts are never altered, reviews are quoted verbatim, and no number appears that the client has not confirmed. The Google rating (4.7) is the single source in src/data/reviews.ts and is rendered from there.

## Layout

A centred wrap (82rem max, fluid gutter of 1rem to 3rem) over the full-bleed sky. Sections breathe with a fluid block padding (clamp 3.5rem to 6.5rem). Spacing follows a 4px-based scale (0.25rem to 6rem).

Most sections are a single large glass panel with generous fluid padding (clamp 1.75rem to 3.5rem), or a two-column split of copy and glass (ratios near 1.15/0.85 or 0.85/1) that collapses to one column at 60rem. Where content divides inside a panel, it is split like a window: muntins and mullions (6px white bars between rows of the style grid, 1px green hairlines between panes and list cells), not separate floating cards.

Page headers follow the image's own proportions and never leave a dead half. With no image, the panel runs the full wrap width, split heading left and lede plus actions right. A wide image of 2.2:1 or more and at least 1800px wide shares one panel with that split text, set in as its lower light with a 12px frame, never as a second panel stacked beneath; a landscape image sits beside the text, matching the text pane's height (cropping a little from the sides only when the text is taller); a portrait image sits in a narrow column of at most 18rem. The first section after a page header starts at a reduced top padding so the header and page read as one piece. Frames are capped near the source's pixel width, so no image is upscaled much.

Breakpoints in use: 78rem (header phone number collapses, grids reflow), 66rem (desktop nav gives way to the menu button), 60rem (two-column splits stack), 40rem (phone: single columns, header CTA hides). The review track bleeds to the viewport edge with scroll snapping so cards scroll off-screen instead of clipping at the gutter.

### Named Rules
**The Own Proportions Rule.** Photos are shown at their natural aspect. A page-header image is never cropped to a thin slice and enlarged; pick the banner, side or portrait layout the image supports.

## Elevation & Depth

Depth is glass over sky. Every panel combines a translucent white gradient fill, a 20px backdrop blur with 180 percent saturation, an inner specular top line, a faint inner white ring, and a soft green-tinted drop shadow that falls far below the pane. A pointer-tracked radial sheen moves across each pane on fine pointers. On Chromium, selected panes also refract the sky through an SVG displacement filter. Shadows are never neutral grey and never hard offset; they are long, low-opacity and tinted with green-950.

### Shadow Vocabulary
- **Glass rest** (`inset 0 1px 0 rgb(255 255 255 / 0.95), inset 0 -1px 0 rgb(255 255 255 / 0.35), inset 0 0 0 1px rgb(255 255 255 / 0.35), 0 1px 2px rgb(13 42 29 / 0.06), 0 24px 48px -24px rgb(13 42 29 / 0.32)`): every glass pane at rest.
- **Glass lift** (`... 0 2px 4px rgb(13 42 29 / 0.06), 0 32px 64px -24px rgb(13 42 29 / 0.4)`): the header once scrolled, glass button hover.
- **Gem** (`inset 0 1px 0 rgb(255 255 255 / 0.45), inset 0 -2px 4px rgb(0 0 0 / 0.18), 0 0 0 1px rgb(13 42 29 / 0.35), 0 10px 24px -10px rgb(13 42 29 / 0.6)`): green primary buttons and green discs.
- **Inset field** (`inset 0 1px 2px rgb(13 42 29 / 0.08), 0 1px 0 rgb(255 255 255 / 0.9)`): inputs sit slightly into the glass.

### Named Rules
**The Three Glasses Rule.** Use the three fills by role: standard glass for large content panels; strong glass (0.86 to 0.7 white) for the header, menus, cards and any panel dense with text; clear glass (0.45 to 0.2 white) for bezels that frame photos and for small chips. Liquid refraction is reserved for the large hero-scale panes and the header, never on every small element.

**The Honest Fallback Rule.** Without backdrop-filter support glass becomes 0.92 white; under reduced transparency it becomes 0.95 white with no blur and no refraction. Legibility never depends on the effect.

## Shapes

Soft, generous corners: 28px on glass panels, 24px on cards and the mobile menu, 16px on inset clauses and logo tiles, 12px on photo tiles, inputs and menu items. Photo tiles stay tight so the product photos keep their square frames and the glass panels read as the soft container. Every control is a full pill. The hero window is an arch: fully rounded top, 26px bottom corners. The green footer rises from the bottom of the page with 36px top corners.

### Named Rules
**The Concentric Corners Rule.** A frame holding an image or an inner pane sets a local pad and its inner radius is the outer radius minus that pad (for example a 28px bezel with 12px padding holds a 16px image corner). Pads in use are 8px to 14px. Never give the inner element the same radius as its frame.

**The Inset Logo Rule.** In the pill header the logo is inset past the rounded end cap (1.85rem left padding, 1.5rem on phones) so its square-cornered base clears the curve.

## Components

### Buttons
Polished green gems and clear glass pills.
- **Shape:** full pill (999px), minimum 3.25rem tall (3rem in the header).
- **Primary:** a green gem: a top white gloss over a vertical green gradient around green-800, white 650-weight text, the Gem shadow. Optional trailing arrow icon.
- **Hover / Focus:** brightens 8 percent and lifts 1px with a deeper shadow; presses 1px down when active; focus is a 3px green-800 outline offset 3px.
- **Glass:** strong glass fill with backdrop blur, green-900 text, a faint green ring; hover moves to the Glass lift shadow. Used for every secondary action (phone, read more, gallery).

### Chips
- **Style:** pills are reserved for controls. Town names in the service area are a plain sentence under the map, linked where a town page exists, so nothing looks tappable that is not.

### Cards / Containers
- **Corner Style:** 28px panels, 24px review cards.
- **Background:** one of the three glass fills.
- **Shadow Strategy:** Glass rest; see Elevation & Depth.
- **Border:** none; the inner white ring and specular line do the edge work. Gold rim only on the three named surfaces.
- **Internal Padding:** fluid clamp(1.75rem, 1rem + 3vw, 3.5rem) for panels, 2rem for cards. Inner dividers are 1px green hairlines.

### Inputs / Fields
- **Style:** 0.82 white fill, 1px green-tinted border (0.22 alpha), 12px radius, 3.25rem tall, inset field shadow. Labels above in 650 weight green-900; optional hints inline in 400 soft ink.
- **Focus:** border turns green-800, fill turns solid white, and a 4px sky halo (sky-300 at 0.7) replaces the outline.
- **Error:** error red border on error blush fill, a bold error line below the field.

### Navigation
- **Header:** a sticky floating pill of strong glass with the gold rim and liquid refraction, 4.75rem tall, holding the inset logo, centred nav, phone number and a green gem "Free estimate". It gains the lift shadow once the page scrolls.
- **Links:** green-900 pills at 560 weight; hover is a 0.7 white pill with a top specular line; the current page is a sky tint pill (sky-300 at 0.45).
- **Menus:** dropdowns are strong-glass panels with 20px corners and 12px item corners. Below 66rem a round 3rem menu button opens a strong-glass sheet with stacked links and full-width buttons.
- **Footer:** the one dark surface: green glass (green-900 to green-950) with white links underlined in gold-400, sky-200 secondary labels and white logo tiles for badges.

### Style Drawings
Each window and door style is drawn partly open, seen from inside the house: a white frame and sill (windows) or threshold (doors) stroked in green-800, the sky (sky-300 to sky-400 gradient) visible through the opening, and the sash or door in its open position, swung, slid or tilted. Sashes are a white profile with pale glass inset by their rails (doors carry a deeper bottom rail); glass wider than a narrow strip gets two white glints. Solid doors are white slabs with a glass light and faint raised panels drawn in the leaf's perspective. Each operable leaf shows a small lever handle. Everything stays inside the frame: outward sashes draw smaller, inward ones larger but never past the frame's outer edge. Two stroke weights only: 1.75 for frames and leaves, 1.1 for inner edges. Only the fixed window is drawn closed. Hover deepens the sky to sky-400 to sky-500. They sit in the mullioned style grid, one row per product family.

### Arch Window
The homepage hero: a clear-glass arch bezel with the gold rim, the photo set inside with concentric corners and a diagonal reflection streak, crossfading slowly (1.8s fade, 8s settle from 1.05 scale). Nothing floats over the photo except a small glass pause control in the lower corner; the Google rating and founding year sit in a proof row under the tagline. No centre muntin.

## Do's and Don'ts

### Do:
- **Do** put every content surface on glass over the fixed sky, choosing standard, strong or clear glass by role.
- **Do** use green-800 gems for the primary action and glass pills for everything secondary.
- **Do** compute inner corners as outer radius minus a local pad.
- **Do** divide panes inside a panel with mullion bars and green hairlines rather than separate cards.
- **Do** show photos at their own proportions and choose the banner, side or portrait page-header layout the image supports.
- **Do** draw window and door styles partly open with the sky visible through the gap.
- **Do** use the exponential ease-out (cubic-bezier(0.16, 1, 0.3, 1)) with slow durations (0.35s for controls, up to 1.8s for photo crossfades), and stop all motion under reduced motion.
- **Do** keep scroll motion barely there: content fades in with an 8px lift over 0.6s as it enters, lists stagger 40ms (capped at six), nothing already on screen animates, and none of it runs under reduced motion.
- **Do** keep text on the sky in green-950 so it holds contrast over blue.

### Don't:
- **Don't** add a gold rim beyond the header bar, the hero arch bezel and the warranty document.
- **Don't** use gold as a fill or as text colour.
- **Don't** put an eyebrow or kicker above a heading.
- **Don't** crop a photo to a slice and enlarge it to fill a frame.
- **Don't** draw swing arcs or dashed opening notation on style drawings.
- **Don't** use a dark navy header or a flat white page background.
- **Don't** use em or en dashes in prose, change a fact, paraphrase a review, or show a number the client has not confirmed.
- **Don't** use grey or hard offset shadows; shadows are long, soft and green-tinted.

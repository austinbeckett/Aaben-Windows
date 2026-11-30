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

<!-- impeccable:design-map -->
Name: Aaben Windows and Doors
Colors: primary: green-950 #0d2a1d; secondary: sky-50 #eaf6fc; tertiary: gold-600 #96844f; neutral: green-100 #e0eee6; primary: green-900 #153a29; primary: green-800 #1d4f37 (+14 more in the sidecar)
Fonts: Hanken Grotesk Variable (display, headline, title, title-sm, lede, body, label, button)
Spacing: 1 0.25rem, 2 0.5rem, 3 0.75rem, 4 1rem, 5 1.5rem, 6 2rem, 7 3rem, 8 4rem, 9 6rem, section clamp(3.5rem, 2rem + 4vw, 6.5rem), gutter clamp(1rem, 0.5rem + 2.5vw, 3rem), wrap 82rem
Radius: xs 6px, sm 12px, md 16px, menu 20px, tile 12px, card 24px, lg 28px, pill 999px
North Star: "Glass Held Up to the Sky"
Rules:
- The Three Rims Rule. The gold rim appears on exactly three surfaces: the header bar, the hero arch bezel, and the warranty document (on the homepage and the warranty page).
- The Green Voice Rule. All type is green or green-black ink.
- The No Kicker Rule. No eyebrow, kicker or small label sits above a heading.
- The Plain Prose Rule. Prose uses no em or en dashes.
- The Own Proportions Rule. Photos are shown at their natural aspect.
- (+4 more)
Elevation:
- Glass rest: inset 0 1px 0 rgb(255 255 255 / 0.95), inset 0 -1px 0 rgb(255 255 255 / 0.35), inset 0 0 0 1px rgb(255 255 255 / 0.35), 0 1px 2px rgb(13 42 29 / 0.06), 0 24px 48px -24px rgb(13 42 29 / 0.32)
- Glass lift: ... 0 2px 4px rgb(13 42 29 / 0.06), 0 32px 64px -24px rgb(13 42 29 / 0.4)
- Gem: inset 0 1px 0 rgb(255 255 255 / 0.45), inset 0 -2px 4px rgb(0 0 0 / 0.18), 0 0 0 1px rgb(13 42 29 / 0.35), 0 10px 24px -10px rgb(13 42 29 / 0.6)
- Inset field: inset 0 1px 2px rgb(13 42 29 / 0.08), 0 1px 0 rgb(255 255 255 / 0.9)
Don't:
- Don't add a gold rim beyond the header bar, the hero arch bezel and the warranty document.
- Don't use gold as a fill or as text colour.
- Don't put an eyebrow or kicker above a heading.
- Don't crop a photo to a slice and enlarge it to fill a frame.
- Don't draw swing arcs or dashed opening notation on style drawings.
- Don't use a dark navy header or a flat white page background.
- Don't use em or en dashes in prose, change a fact, paraphrase a review, or show a number the client has not confirmed.
- Don't use grey or hard offset shadows; shadows are long, soft and green-tinted.
Full: .impeccable/design-full.md (read a section when you need its detail)

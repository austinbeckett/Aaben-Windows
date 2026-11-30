// Content fades in with a small lift as it scrolls into view (see the
// Reveal block in global.css). Content is visible unless
// this script runs, and nothing moves under reduced motion.
//
// Opacity only ever lands on a glass pane itself or on something with no glass
// inside it: a translucent ancestor would become a backdrop root and flatten
// the frosted blur of every pane within it while it fades.

const STAGGER_CAP = 5;

export function initReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  const main = document.querySelector("main");
  if (!main) return;

  const outsideHero = (el: Element) => !el.closest(".hero");
  const hasGlassInside = (el: Element) => el.querySelector(".glass") !== null;

  // Things to observe. A stagger group is observed as one unit and reveals
  // its children together, each delayed by its index.
  const watched = new Set<Element>();

  // 1. Top-level glass panes (a pane inside another pane rides with its parent).
  main.querySelectorAll<HTMLElement>(".glass").forEach((pane) => {
    if (!outsideHero(pane) || pane.parentElement?.closest(".glass")) return;
    if (pane.closest("[data-reveal-stagger]")) return; // handled by its group
    pane.dataset.reveal = "";
    watched.add(pane);
  });

  // 2. Section headings, ledes and their actions standing on the sky, outside any glass.
  main.querySelectorAll<HTMLElement>(".section h2, .section .lede, .section .btn, .section .link-arrow").forEach((el) => {
    if (!outsideHero(el) || el.closest(".glass") || hasGlassInside(el)) return;
    el.dataset.reveal = "";
    watched.add(el);
  });

  // 3. Lists that arrive as lists.
  main.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
    if (!outsideHero(group)) return;
    Array.from(group.children).forEach((child, i) => {
      const el = child as HTMLElement;
      if (el.querySelector(".glass")) return;
      el.dataset.reveal = "";
      el.style.setProperty("--i", String(Math.min(i, STAGGER_CAP)));
    });
    watched.add(group);
  });

  const show = (el: Element) => {
    if (el.hasAttribute("data-reveal-stagger")) {
      el.querySelectorAll(":scope > [data-reveal]").forEach((c) => c.classList.add("is-in"));
    } else {
      el.classList.add("is-in");
    }
  };

  // Anything already on screen (first paint, back navigation, anchor jumps)
  // is shown at once, without the entrance.
  const vh = window.innerHeight;
  const pending: Element[] = [];
  watched.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) {
      el.classList.add("reveal-instant");
      if (el.hasAttribute("data-reveal-stagger")) {
        el.querySelectorAll(":scope > [data-reveal]").forEach((c) => c.classList.add("reveal-instant"));
      }
      show(el);
    } else {
      pending.push(el);
    }
  });

  document.documentElement.classList.add("reveal-ready");

  const left = new Set(pending);
  const reveal = (el: Element) => {
    show(el);
    io.unobserve(el);
    left.delete(el);
    if (!left.size) window.removeEventListener("scroll", onScroll);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
    },
    { rootMargin: "0px 0px -6% 0px" },
  );
  pending.forEach((el) => io.observe(el));

  // A fast fling or a jump to the bottom can carry an element past the
  // observer without it ever intersecting. Once scrolling settles, show
  // anything that is above the bottom of the screen.
  let settle = 0;
  function onScroll() {
    clearTimeout(settle);
    settle = window.setTimeout(() => {
      const vh = window.innerHeight;
      left.forEach((el) => { if (el.getBoundingClientRect().top < vh) reveal(el); });
    }, 150);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
}

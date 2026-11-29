// Liquid glass behaviour shared by every page.
// 1. Chromium can refract the backdrop through the #liquid-glass SVG filter;
//    other browsers keep the blur-and-saturate glass.
// 2. A specular highlight follows the pointer across each pane.

type UAData = { brands?: { brand: string }[] };

export function initGlass() {
  const ua = (navigator as Navigator & { userAgentData?: UAData }).userAgentData;
  const chromium = ua?.brands?.some((b) => /Chromium/i.test(b.brand)) ?? false;
  const reduceTransparency = window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
  if (chromium && !reduceTransparency) document.documentElement.classList.add("liquid");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (reduceMotion || !finePointer) return;

  let frame = 0;
  let last: PointerEvent | null = null;
  window.addEventListener(
    "pointermove",
    (e) => {
      last = e;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const pane = (last?.target as Element | null)?.closest<HTMLElement>(".glass");
        if (!pane || !last) return;
        const r = pane.getBoundingClientRect();
        pane.style.setProperty("--px", `${((last.clientX - r.left) / r.width) * 100}%`);
        pane.style.setProperty("--py", `${((last.clientY - r.top) / r.height) * 100}%`);
      });
    },
    { passive: true },
  );
}

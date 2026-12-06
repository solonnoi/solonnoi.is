import { useEffect } from "react";

/**
 * Scroll reveals for anything marked with `data-reveal`.
 *
 * Content is visible by default: only elements that start below the fold are
 * hidden (with `.reveal-wait`), and only once JS is running, so nothing gets
 * stuck invisible if scripts are slow or fail. Elements that enter the
 * viewport in the same frame are staggered in DOM order.
 *
 * Variants (value of data-reveal): "" rise + unblur, "clip" wipe up,
 * "rule" draw the top rule left to right.
 */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (el) => !el.classList.contains("reveal-in")
    );
    const fold = window.innerHeight * 0.92;
    const pending = els.filter((el) => el.getBoundingClientRect().top > fold);
    pending.forEach((el) => el.classList.add("reveal-wait"));

    const io = new IntersectionObserver(
      (entries) => {
        const hits = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) =>
            a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
          );
        hits.forEach((el, i) => {
          el.style.setProperty("--rd", `${Math.min(i, 6) * 70}ms`);
          el.classList.add("reveal-in");
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    pending.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** On a fresh load of /#section, React renders after the browser tried to scroll. */
export function useHashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);
}

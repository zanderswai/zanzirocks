import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Site-wide scroll reveal. On every route change it marks section headings, intros
 * and the items of card grids/lists that sit below the fold, then fades each in
 * as it enters the viewport. Items in the same grid get a short stagger.
 * Anything already on screen is left alone, so nothing ever loads hidden.
 */
const SELECTOR = [
  "main section h2",
  "main section h2 + p",
  "main section [data-reveal]",
  "main section .grid > *",
  "main section .route-rail > *",
].join(",");

export function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let io: IntersectionObserver | null = null;
    // Wait a frame so the new route has rendered.
    const raf = requestAnimationFrame(() => {
      const vh = window.innerHeight;
      const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
        (el) => !el.closest("[data-no-reveal]") && el.getBoundingClientRect().top > vh * 0.9,
      );

      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.classList.add("in");
            io?.unobserve(e.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );

      for (const el of els) {
        const parent = el.parentElement;
        const isGridItem = parent?.classList.contains("grid") || parent?.classList.contains("route-rail");
        if (isGridItem && parent) {
          const index = Array.prototype.indexOf.call(parent.children, el) % 4;
          el.style.setProperty("--d", `${index * 60}ms`);
        }
        el.classList.add("rv");
        io.observe(el);
      }
    });

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      document.querySelectorAll(".rv").forEach((el) => el.classList.remove("rv", "in"));
    };
  }, [pathname]);
}

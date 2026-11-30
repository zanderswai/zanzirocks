import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Wraps an itinerary list. A gold line draws down the left edge as the reader
 * scrolls through the days, and each day's marker fills once the line reaches it.
 */
export default function RouteRail({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const line = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (line - rect.top) / rect.height));
      el.style.setProperty("--p", p.toFixed(4));
      for (const child of Array.from(el.children) as HTMLElement[]) {
        const passed = child.getBoundingClientRect().top + 36 < line;
        if (passed) child.setAttribute("data-passed", "");
        else child.removeAttribute("data-passed");
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={cn("route-rail", className)}>
      {children}
    </div>
  );
}

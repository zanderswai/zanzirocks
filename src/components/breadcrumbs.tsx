import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type Crumb = { label: string; to: string };

/**
 * Page breadcrumb for full-bleed heroes. Sits below the fixed navigation bar
 * (which is 16px from the top and 56px tall) and lines up with the hero copy.
 */
export default function Breadcrumbs({
  trail,
  current,
  className,
}: {
  trail: Crumb[];
  current: string;
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("absolute z-10 top-24 md:top-28 left-6 right-6 md:left-16 md:right-16", className)}
    >
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-white/60 text-shadow-hero">
        {trail.map((c) => (
          <li key={c.to} className="flex items-center gap-2">
            <Link to={c.to} className="hover:text-white transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60">
              {c.label}
            </Link>
            <span aria-hidden className="text-white/30">/</span>
          </li>
        ))}
        <li aria-current="page" className="text-white/90">
          {current}
        </li>
      </ol>
    </nav>
  );
}

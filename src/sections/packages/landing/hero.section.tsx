import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const PILLS = [
  { label: "Day trips", href: "#day-trips" },
  { label: "3-day safaris", href: "#3-day" },
  { label: "4-day safaris", href: "#4-day" },
  { label: "Premium packages", href: "#premium" },
  { label: "Custom safari", href: "#custom" },
];

export default function PackagesHeroSection() {
  return (
    <section className="pt-16 pb-16">
      <div className="max-w-4xl">
        <Badge
          variant="outline"
          className="border-primary/40 text-primary font-label text-xs mb-6"
        >
          Safari packages · Tanzania
        </Badge>

        <h1 className="font-headline text-6xl md:text-7xl lg:text-7xl leading-none tracking-tight mb-6">
          Choose your{" "}
          <span className="text-primary">adventure.</span>
        </h1>

        <p className="text-on-surface-variant text-base font-normal max-w-xl leading-relaxed mb-10">
          From a single day swimming with whale sharks to a week-long sweep of
          Tanzania's greatest parks — every package is operated by local experts
          who live here year-round.
        </p>

        <div className="flex flex-wrap gap-2">
          {PILLS.map((pill, i) => (
            <Link
              key={i}
              to={pill.href}
              className="font-label text-xs border border-outline-variant/20 text-on-surface-variant/60 hover:border-primary/50 hover:text-primary rounded-full px-3 py-1.5 transition-colors duration-200"
            >
              {pill.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

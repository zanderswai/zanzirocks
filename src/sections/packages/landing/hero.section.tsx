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
    <section className="pt-36 md:pt-40 pb-12">
      <div className="max-w-4xl">
        <p className="font-mono text-xs text-outline mb-4">Safari packages · Tanzania</p>

        <h1 className="font-headline leading-[1.05] tracking-[-0.02em] mb-6 text-[2.5rem] md:text-6xl lg:text-7xl">
Choose your{" "}
          <span className="italic text-primary">adventure.</span>
</h1>

        <p className="text-on-surface-variant text-base font-normal max-w-xl leading-relaxed mb-10">
          From a single day swimming with whale sharks to a week-long sweep of
          Tanzania's northern parks, every package is run by guides who live
          here year-round.
        </p>

        <div className="flex flex-wrap gap-2">
          {PILLS.map((pill, i) => (
            <Link
              key={i}
              to={pill.href}
              className="text-[13px] border border-on-surface/12 text-on-surface-variant hover:text-on-surface hover:border-on-surface/30 rounded-lg h-8 px-3 inline-flex items-center transition-colors duration-200"
            >
              {pill.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

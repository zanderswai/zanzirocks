import { Link } from "react-router-dom";

const PILLS = [
  { label: "Zanzibar Island", href: "#zanzibar" },
  { label: "Serengeti", href: "#serengeti" },
  { label: "Ngorongoro Crater", href: "#ngorongoro" },
  { label: "Nyerere Park", href: "#nyerere" },
  { label: "Tarangire", href: "#tarangire" },
  { label: "Mafia Island", href: "#mafia" },
];

export default function DestinationsHeroSection() {
  return (
    <section className="pt-36 md:pt-40 pb-12">
      <div className="max-w-4xl">
        <p className="font-mono text-xs text-outline mb-4">All destinations · Tanzania</p>

        <h1 className="font-headline leading-[1.05] tracking-[-0.02em] mb-6 text-[2.5rem] md:text-6xl lg:text-7xl">
Tanzania,{" "}
          <span className="italic text-primary">in full.</span>
</h1>

        <p className="text-on-surface-variant text-base font-normal max-w-xl leading-relaxed mb-10">
          Four parks in the north and south, plus Zanzibar and Mafia on the
          coast. Each page covers when to go, what you'll see and the trips that
          include it.
        </p>

        {/* Destination pill anchors */}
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

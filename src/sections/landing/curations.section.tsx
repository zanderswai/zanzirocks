import { Link } from "react-router-dom";
import { RiArrowRightLine } from "@remixicon/react";

const services = [
  {
    id: "curators",
    label: "One planner, start to finish",
    desc: "The person who plans your trip stays on WhatsApp while you travel, any hour of the day.",
    cta: "Talk to a planner",
    href: "/contact",
    image:
      "https://images.unsplash.com/photo-1716206701107-55b7f1f2c0e0?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: "itineraries",
    label: "Packages you can change",
    desc: "Add a night in Stone Town, a spice farm or a beach sundowner to any trip. The price is agreed before you go.",
    cta: "See packages",
    href: "/packages",
    image:
      "https://images.unsplash.com/photo-1565639828644-ff8e088ebfa8?q=80&w=2574&auto=format&fit=crop",
  },
  {
    id: "transport",
    label: "Flights and drives arranged",
    desc: "Light aircraft into the parks, a private Land Cruiser on the ground and hotel transfers at both ends.",
    cta: "See destinations",
    href: "/destinations",
    image:
      "https://plus.unsplash.com/premium_photo-1661894639801-a671abf61b43?q=80&w=1287&auto=format&fit=crop",
  },
] as const;

export default function CurationsSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mb-10 md:mb-12 max-w-2xl">
        <h2 className="font-headline leading-tight tracking-[-0.02em] text-4xl md:text-5xl">
Masterful curation for the{" "}
          <span className="italic text-primary">discerning voyager.</span>
</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
        {services.map(({ id, label, desc, cta, href, image }) => (
          <div key={id}>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl mb-6 bg-surface-container">
              <img alt="" className="w-full h-full object-cover" src={image} loading="lazy" />
            </div>
            <h3 className="text-2xl font-headline mb-2">{label}</h3>
            <p className="text-on-surface-variant text-[15px] leading-relaxed mb-4">{desc}</p>
            <Link
              to={href}
              className="inline-flex items-center gap-1.5 text-sm text-on-surface hover:text-primary transition-colors"
            >
              {cta}
              <RiArrowRightLine className="size-4" />
            </Link>
          </div>
        ))}
      </div>

    </section>
  );
}

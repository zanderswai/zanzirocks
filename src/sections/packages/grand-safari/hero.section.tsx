import { Button } from "@/components/ui/button";
import { RiArrowRightLine } from "@remixicon/react";
import { Link } from "react-router-dom";

const CHIPS = [
  { value: "6 Days", label: "Duration" },
  { value: "From $2,555", label: "Per person" },
  { value: "3 Parks", label: "Destinations" },
  { value: "Dec – Mar", label: "Calving season" },
];

export default function GrandSafariHeroSection() {
  return (
    <section className="relative w-full h-screen flex flex-col overflow-hidden">
      <div className="absolute inset-0">
        <img
          alt="Luxury tented camp at golden hour on the Serengeti plains"
          className="w-full h-full object-cover"
          src="https://plus.unsplash.com/premium_photo-1661894639801-a671abf61b43?q=80&w=2670&auto=format&fit=crop"
        />
        <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/95 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />
        {/* Subtle gold tint */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* Breadcrumb */}
      <div className="relative z-10 flex items-center gap-2 font-label text-xs text-white/35 px-8 md:px-16 pt-8">
        <Link to="/" className="hover:text-white/60 transition-colors">Home</Link>
        <span className="text-white/20">/</span>
        <Link to="/packages" className="hover:text-white/60 transition-colors">Packages</Link>
        <span className="text-white/20">/</span>
        <span className="text-primary/70">Grand Safari</span>
      </div>

      <div className="relative z-10 mt-auto px-8 md:px-16 pb-16">
        <div className="max-w-5xl">
          {/* Premium rating */}
          <div className="flex items-center gap-2 mb-4">
            <p className="font-mono text-xs text-outline mb-4">Premium experience · Serengeti · Ngorongoro · Zanzibar</p>
            <div className="flex gap-0.5 ml-2">
              <span className="font-mono text-xs tabular-nums">{5}.0/5</span>
            </div>
          </div>

          <h1 className="font-headline text-white text-shadow-hero mb-6 text-[2.5rem] md:text-6xl lg:text-7xl leading-[1.05] tracking-[-0.02em]">
Grand Safari{" "}
            <span className="italic text-primary">&amp; Zanzibar Town.</span>
</h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {CHIPS.map((chip, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-white/8 backdrop-blur-sm border border-white/12 rounded-full px-3 py-1.5"
              >
                <span className="font-headline text-sm text-primary">{chip.value}</span>
                <span className="font-label text-xs text-white/40">{chip.label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4">
            <p className="text-white/55 text-sm font-normal max-w-md leading-relaxed">
              Tanzania's complete story in six days. Witness the calving season
              on the Ndutu plains, descend into Ngorongoro Crater, walk among
              Tarangire's baobabs, then end with a night in Stone Town as the
              dhow lights reflect off the harbour.
            </p>
            <div className="flex flex-wrap gap-3 shrink-0 sm:ml-auto">
              <Button
                asChild
                className="bg-primary text-on-primary hover:bg-primary-fixed font-medium text-sm px-5 gap-2 h-11 rounded-lg"
              >
                <Link to="/contact">
                  Book this safari <RiArrowRightLine data-icon="inline-end" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm font-label text-sm px-5 h-11 rounded-lg"
              >
                <Link to="#itinerary">See itinerary</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

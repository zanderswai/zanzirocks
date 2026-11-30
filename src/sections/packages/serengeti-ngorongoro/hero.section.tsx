import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RiArrowRightLine } from "@remixicon/react";
import { Link } from "react-router-dom";

const CHIPS = [
  { value: "3 Days", label: "Duration" },
  { value: "From $1,589", label: "Per person" },
  { value: "Fly-in", label: "Zanzibar → Serengeti" },
  { value: "Year-round", label: "Ngorongoro" },
];

export default function SerengetiNgorongoroHeroSection() {
  return (
    <section className="relative w-full h-screen flex flex-col overflow-hidden">
      <div className="absolute inset-0">
        <img
          alt="Wildebeest migration crossing with Ngorongoro Crater in the distance"
          className="w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1721840432289-d0041522103d?q=80&w=2670&auto=format&fit=crop"
        />
        <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-black/95 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent" />
      </div>

      {/* Breadcrumb */}
      <div className="relative z-10 flex items-center gap-2 font-label text-xs text-white/35 px-8 md:px-16 pt-8">
        <Link to="/" className="hover:text-white/60 transition-colors">Home</Link>
        <span className="text-white/20">/</span>
        <Link to="/packages" className="hover:text-white/60 transition-colors">Packages</Link>
        <span className="text-white/20">/</span>
        <span className="text-primary/70">Serengeti & Ngorongoro</span>
      </div>

      <div className="relative z-10 mt-auto px-8 md:px-16 pb-16">
        <div className="max-w-5xl">
          <Badge
            variant="outline"
            className="border-primary/40 text-primary font-label text-xs mb-4"
          >
            Top rated · Northern Circuit · 3 days
          </Badge>
          <h1 className="font-headline text-5xl md:text-7xl lg:text-7xl text-white leading-none tracking-tight text-shadow-hero mb-6">
            Migration.{" "}
            <span className="text-primary">Crater.</span>{" "}
            Three Days.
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
              Tanzania's two most iconic wildlife experiences back to back.
              Fly direct from Zanzibar and witness the wildebeest migration, then
              descend 600 metres into the world's most concentrated wildlife arena.
            </p>
            <div className="flex flex-wrap gap-3 shrink-0 sm:ml-auto">
              <Button
                asChild
                className="bg-primary text-on-primary hover:bg-primary-container font-medium text-xs px-8 gap-2"
              >
                <Link to="/contact">
                  Book This Safari <RiArrowRightLine data-icon="inline-end" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm font-label text-xs px-8"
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

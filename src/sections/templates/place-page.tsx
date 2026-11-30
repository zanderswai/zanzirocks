import { Link, Navigate } from "react-router-dom";
import { RiArrowRightLine } from "@remixicon/react";
import { Button } from "@/components/ui/button";
import Breadcrumbs from "@/components/breadcrumbs";
import { ALL_PACKAGES } from "@/sections/landing/packages.section";
import { PLACE_HREF, PLACE_PAGES, placeById } from "@/lib/extra-pages";
import { formatCoords, PLACE_COORDS } from "@/lib/coords";

/** Destination page built from shared data, for places without a hand-built page. */
export default function PlacePage({ id }: { id: string }) {
  const page = PLACE_PAGES.find((p) => p.id === id);
  const d = placeById(id);
  if (!page || !d) return <Navigate to="/destinations" replace />;

  const name = d.name.toLowerCase().split(" ").slice(-1)[0];
  const trips = ALL_PACKAGES.filter((p) => p.route.toLowerCase().includes(name) || p.title.toLowerCase().includes(name));
  const coords = PLACE_COORDS[id];

  return (
    <main>
      <section className="relative w-full h-screen min-h-[640px] flex flex-col overflow-hidden">
        <div className="absolute inset-0">
          <img alt={d.name} className="w-full h-full object-cover" src={d.image.replace(/w=\d+/, "w=2400")} />
          <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black/95 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />
        </div>

        <Breadcrumbs trail={[{ label: "Home", to: "/" }, { label: "Destinations", to: "/destinations" }]} current={d.name} />

        <div className="relative z-10 mt-auto px-6 md:px-16 pb-16">
          <div className="max-w-5xl">
            <p className="font-mono text-xs text-white/70 mb-4">
              {d.name} · {coords ? formatCoords(coords) : "Tanzania"}
            </p>
            <h1 className="font-headline text-white text-shadow-hero mb-6 text-[2.5rem] md:text-6xl lg:text-7xl leading-[1.05] tracking-[-0.02em]">
              {page.lead}{" "}
              <span className="italic text-primary">{page.highlight}</span>
            </h1>
            <p className="text-white/70 text-[15px] max-w-xl leading-relaxed">{d.description}</p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <section className="py-20 md:py-28 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12">
          <div>
            <h2 className="font-headline text-4xl md:text-5xl leading-tight tracking-[-0.02em]">
              What {d.name}{" "}
              <span className="italic text-primary">is known for</span>
            </h2>
          </div>
          <ul className="border-t border-on-surface/8">
            {d.highlights.map((h, i) => (
              <li key={h} className="flex items-baseline gap-5 py-5 border-b border-on-surface/8">
                <span className="font-mono text-xs text-outline tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-headline text-2xl text-on-surface">{h}</span>
              </li>
            ))}
          </ul>
        </section>

        {trips.length > 0 && (
          <section className="pb-20 md:pb-28">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-headline text-4xl md:text-5xl leading-tight tracking-[-0.02em]">
                Trips that include{" "}
                <span className="italic text-primary">{d.name}</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trips.map((p) => (
                <Link
                  key={p.slug}
                  to={`/packages/${p.slug}`}
                  className="group flex flex-col rounded-2xl overflow-hidden bg-surface-container-low border border-on-surface/8 hover:border-on-surface/16 hover:bg-surface-container transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface-container">
                    <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <p className="font-mono text-xs text-outline">{p.route}</p>
                    <h3 className="mt-2 font-headline text-2xl text-on-surface leading-tight">{p.title}</h3>
                    <p className="mt-1 text-sm text-on-surface-variant">{p.duration}</p>
                    <p className="mt-auto pt-4 font-mono text-sm text-on-surface tabular-nums">{p.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="pb-20 md:pb-28">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-headline text-4xl md:text-5xl leading-tight tracking-[-0.02em]">
              Nearby{" "}
              <span className="italic text-primary">parks</span>
            </h2>
            <Button asChild className="w-fit bg-primary text-on-primary hover:bg-primary-fixed font-medium text-sm px-5 gap-2 h-11 rounded-lg">
              <Link to="/contact">
                Plan a trip here <RiArrowRightLine className="size-4" />
              </Link>
            </Button>
          </div>
          <ul className="border-t border-on-surface/8">
            {page.nearby.map((nid) => {
              const n = placeById(nid);
              if (!n) return null;
              return (
                <li key={nid} className="border-b border-on-surface/8">
                  <Link
                    to={PLACE_HREF[nid] ?? "/destinations"}
                    className="group flex flex-col md:flex-row md:items-center gap-1 md:gap-6 py-5 -mx-3 px-3 rounded-xl hover:bg-surface-container-low transition-colors"
                  >
                    <span className="font-headline text-xl md:text-2xl text-on-surface md:flex-1">{n.name}</span>
                    <span className="font-mono text-xs text-outline">{n.heroTag}</span>
                    <RiArrowRightLine className="hidden md:block size-5 text-outline group-hover:text-primary transition-colors" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}

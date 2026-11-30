import { Link, Navigate, useParams } from "react-router-dom";
import { RiArrowRightLine, RiWhatsappLine } from "@remixicon/react";
import { Button } from "@/components/ui/button";
import Breadcrumbs from "@/components/breadcrumbs";
import RouteRail from "@/components/route-rail";
import { ALL_PACKAGES } from "@/sections/landing/packages.section";
import { PLACE_HREF, TRIP_PAGES, pkgBySlug, placeById } from "@/lib/extra-pages";
import { formatCoords, PLACE_COORDS } from "@/lib/coords";

const coordsFor = (id: string) => PLACE_COORDS[id === "mafia-island" ? "mafia" : id];

/** Package page built from shared data, for trips without a hand-built page. */
export default function TripPage({ slug: slugProp }: { slug?: string }) {
  const params = useParams();
  const slug = slugProp ?? params.slug ?? "";
  const page = TRIP_PAGES.find((t) => t.slug === slug);
  const pkg = pkgBySlug(slug);
  if (!page || !pkg) return <Navigate to="/packages" replace />;

  const related = ALL_PACKAGES.filter((p) => p.circuit === pkg.circuit && p.slug !== pkg.slug).slice(0, 3);
  const chips = [
    { value: pkg.duration, label: "Duration" },
    { value: pkg.price, label: pkg.priceNum ? "Per person" : "Price" },
    { value: page.mode, label: "Getting there" },
    { value: pkg.category, label: "Trip" },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="relative w-full h-screen min-h-[640px] flex flex-col overflow-hidden">
        <div className="absolute inset-0">
          <img alt={page.imageAlt} className="w-full h-full object-cover" src={page.image} />
          <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black/95 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />
        </div>

        <Breadcrumbs trail={[{ label: "Home", to: "/" }, { label: "Packages", to: "/packages" }]} current={pkg.title} />

        <div className="relative z-10 mt-auto px-6 md:px-16 pb-16">
          <div className="max-w-5xl">
            <p className="font-mono text-xs text-white/70 mb-4">{pkg.route}</p>
            <h1 className="font-headline text-white text-shadow-hero mb-6 text-[2.5rem] md:text-6xl lg:text-7xl leading-[1.05] tracking-[-0.02em]">
              {page.lead}{" "}
              <span className="italic text-primary">{page.highlight}</span>
            </h1>

            <div className="flex flex-wrap gap-2 mb-8">
              {chips.map((c) => (
                <div
                  key={c.label}
                  className="flex items-center gap-2 bg-white/8 backdrop-blur-sm border border-white/12 rounded-lg px-3 py-1.5"
                >
                  <span className="font-headline text-sm text-primary">{c.value}</span>
                  <span className="text-xs text-white/50">{c.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-start gap-6">
              <p className="text-white/70 text-[15px] max-w-md leading-relaxed">{page.intro}</p>
              <div className="flex flex-wrap gap-3 shrink-0 sm:ml-auto">
                <Button asChild className="bg-primary text-on-primary hover:bg-primary-fixed font-medium text-sm px-5 gap-2 h-11 rounded-lg">
                  <Link to="/contact">
                    Book this trip <RiArrowRightLine className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white text-sm px-5 h-11 rounded-lg"
                >
                  <a href="#route">See the route</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Route + booking */}
        <section id="route" className="py-20 md:py-28 scroll-mt-24">
          <div className="mb-10 md:mb-12 max-w-2xl">
            <p className="font-mono text-xs text-outline mb-4">The route</p>
            <h2 className="font-headline text-4xl md:text-5xl leading-tight tracking-[-0.02em]">
              {pkg.durationDays} days.{" "}
              <span className="italic text-primary">One route.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 items-start">
            <div>
              <RouteRail className="flex flex-col gap-4">
                {page.stops.map((s) => (
                  <div key={s.title} className="rounded-2xl bg-surface-container-low border border-on-surface/8 p-6">
                    <p className="font-mono text-xs text-outline mb-2">{s.place}</p>
                    <p className="font-headline text-2xl leading-snug text-on-surface">{s.title}</p>
                  </div>
                ))}
              </RouteRail>
              <p className="mt-6 pl-8 text-sm text-on-surface-variant max-w-lg">
                We send the full day-by-day plan, lodges and what's included with your quote, matched to your dates.
              </p>
            </div>

            <aside className="rounded-2xl bg-surface-container border border-on-surface/8 p-6 flex flex-col gap-5 lg:sticky lg:top-24">
              <div>
                <p className="text-xs text-outline mb-1">{pkg.priceNum ? "Price from" : "Price"}</p>
                <p className="font-headline text-4xl text-primary tabular-nums">
                  {pkg.priceNum ? pkg.price.replace("From ", "") : "On request"}
                </p>
                {pkg.priceNum > 0 && <p className="text-xs text-outline mt-1">per person</p>}
              </div>
              <div className="h-px bg-on-surface/8" />
              <dl className="grid grid-cols-2 gap-3">
                {[
                  { label: "Duration", value: pkg.duration },
                  { label: "Departs", value: page.departs },
                  { label: "Getting there", value: page.mode },
                  { label: "Trip", value: pkg.category },
                ].map((d) => (
                  <div key={d.label}>
                    <dt className="text-xs text-outline mb-0.5">{d.label}</dt>
                    <dd className="text-[13px] text-on-surface">{d.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="h-px bg-on-surface/8" />
              <div className="flex flex-col gap-2.5">
                <Button asChild className="w-full bg-primary text-on-primary hover:bg-primary-fixed font-medium text-sm gap-2 h-11 rounded-lg">
                  <Link to="/contact">
                    Book this trip <RiArrowRightLine className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full h-11 rounded-lg border-on-surface/15 bg-transparent text-on-surface hover:bg-surface-container-high text-sm gap-2"
                >
                  <a href="https://wa.me/+255750908776" target="_blank" rel="noopener noreferrer">
                    <RiWhatsappLine className="size-4" />
                    WhatsApp us
                  </a>
                </Button>
              </div>
              <p className="text-center text-xs text-outline">No payment required to enquire</p>
            </aside>
          </div>
        </section>

        {/* Places on the route */}
        <section className="pb-20 md:pb-28">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-headline text-4xl md:text-5xl leading-tight tracking-[-0.02em]">
              Where this trip{" "}
              <span className="italic text-primary">takes you</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {page.places.map((id) => {
              const d = placeById(id);
              if (!d) return null;
              return (
                <Link
                  key={id}
                  to={PLACE_HREF[id] ?? "/destinations"}
                  className="group flex flex-col rounded-2xl overflow-hidden bg-surface-container-low border border-on-surface/8 hover:border-on-surface/16 hover:bg-surface-container transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface-container">
                    <img src={d.image} alt={d.name} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-xs text-outline">{formatCoords(coordsFor(id) ?? [0, 0])}</p>
                    <h3 className="mt-2 font-headline text-2xl text-on-surface">{d.name}</h3>
                    <p className="mt-1 text-sm text-on-surface-variant">{d.heroTag}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Related trips */}
        {related.length > 0 && (
          <section className="pb-20 md:pb-28">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-headline text-4xl md:text-5xl leading-tight tracking-[-0.02em]">
                Other {pkg.circuit}{" "}
                <span className="italic text-primary">safaris</span>
              </h2>
            </div>
            <ul className="border-t border-on-surface/8">
              {related.map((r) => (
                <li key={r.slug} className="border-b border-on-surface/8">
                  <Link
                    to={`/packages/${r.slug}`}
                    className="group flex flex-col md:flex-row md:items-center gap-1 md:gap-6 py-5 -mx-3 px-3 rounded-xl hover:bg-surface-container-low transition-colors"
                  >
                    <span className="font-headline text-xl md:text-2xl text-on-surface md:flex-1">{r.title}</span>
                    <span className="font-mono text-xs text-outline">
                      {r.route} · {r.duration} · {r.price}
                    </span>
                    <RiArrowRightLine className="hidden md:block size-5 text-outline group-hover:text-primary transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}

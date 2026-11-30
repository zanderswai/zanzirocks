import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { RiArrowRightLine, RiSearchLine } from "@remixicon/react";
import { cn } from "@/lib/utils";

type PackageType = "safari" | "island" | "day-trip" | "combo";

type ZanziPackage = {
  id: string;
  slug: string;
  route: string;
  badge: string;
  title: string;
  duration: string;
  durationDays: number;
  price: string;
  priceNum: number;
  category: string;
  type: PackageType;
  circuit: string;
  highlights: [string, string, string];
  image: string;
};

// eslint-disable-next-line react-refresh/only-export-components
export const ALL_PACKAGES: ZanziPackage[] = [
  {
    id: "nyerere-fly-in-3d",
    route: "Zanzibar → Nyerere → Zanzibar",
    slug: "nyerere-fly-in-safari-3-days",
    badge: "Most popular",
    title: "Nyerere National Park Fly-In Safari",
    duration: "3 days, 2 nights",
    durationDays: 3,
    price: "From $620",
    priceNum: 620,
    category: "Southern safari",
    type: "safari",
    circuit: "southern",
    highlights: [
      "Fly-in direct from Zanzibar — 45 min",
      "Rufiji River boat safari: hippos & crocs",
      "Maasai village cultural experience",
    ],
    image:
      "https://images.unsplash.com/photo-1695367255234-2cb7fbc6425b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "serengeti-ngorongoro-fly-3d",
    route: "Zanzibar → Seronera → Ngorongoro",
    slug: "serengeti-ngorongoro-safari-3-days",
    badge: "Top rated",
    title: "Serengeti & Ngorongoro Safari",
    duration: "3 days, 2 nights",
    durationDays: 3,
    price: "From $1,589",
    priceNum: 1589,
    category: "Northern safari",
    type: "safari",
    circuit: "northern",
    highlights: [
      "Fly into Central Serengeti (Seronera)",
      "Full-day game drives on the endless plains",
      "600m descent into Ngorongoro Crater",
    ],
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "mafia-whale-shark-day",
    route: "Zanzibar → Mafia → Zanzibar",
    slug: "mafia-island-whale-shark-adventure-day-trip",
    badge: "Bucket list",
    title: "Mafia Island Whale Shark Adventure",
    duration: "Day trip",
    durationDays: 1,
    price: "From $550",
    priceNum: 550,
    category: "Coastal island",
    type: "day-trip",
    circuit: "coastal",
    highlights: [
      "50-min scenic flight Zanzibar → Mafia",
      "Snorkel alongside the world's largest fish",
      "Shore BBQ lunch + Kilindoni city tour",
    ],
    image:
      "https://images.unsplash.com/photo-1621583628955-42fbc37bf424?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "nyerere-drive-dar-3d",
    route: "Dar es Salaam → Nyerere",
    slug: "nyerere-selous-safari-from-dar-3-days",
    badge: "Budget value",
    title: "Nyerere Safari from Dar es Salaam",
    duration: "3 days, 2 nights",
    durationDays: 3,
    price: "From $620",
    priceNum: 620,
    category: "Southern safari",
    type: "safari",
    circuit: "southern",
    highlights: [
      "5-hour overland drive through wild Tanzania",
      "Rufiji River sandbank sunset watching",
      "Early morning walking safari with armed rangers",
    ],
    image:
      "https://images.unsplash.com/photo-1588445599591-efe468e9c3ce?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "southern-safari-zanzibar-3d",
    route: "Zanzibar → Dar → Selous",
    slug: "southern-safari-zanzibar-selous-3-days",
    badge: "Southern classic",
    title: "Southern Safari — Zanzibar to Selous",
    duration: "3 days, 2 nights",
    durationDays: 3,
    price: "From $1,200",
    priceNum: 1200,
    category: "Southern safari",
    type: "safari",
    circuit: "southern",
    highlights: [
      "Fly Zanzibar → Dar, then road into Selous",
      "Full-day game drive across all Big Five territory",
      "Return flight from Dar to Zanzibar",
    ],
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "tarangire-ngorongoro-manyara-3d",
    route: "Tarangire → Ngorongoro → Manyara",
    slug: "tarangire-ngorongoro-lake-manyara-3-days",
    badge: "Best variety",
    title: "Tarangire, Ngorongoro & Lake Manyara",
    duration: "3 days, 2 nights",
    durationDays: 3,
    price: "On request",
    priceNum: 0,
    category: "Northern safari",
    type: "safari",
    circuit: "northern",
    highlights: [
      "Tarangire: Africa's largest elephant herds",
      "Ngorongoro Crater — Big Five in one caldera",
      "Lake Manyara's famous tree-climbing lions",
    ],
    image:
      "https://images.unsplash.com/photo-1565639828644-ff8e088ebfa8?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "northern-circuit-4d",
    route: "Tarangire → Serengeti → Ngorongoro",
    slug: "northern-circuit-4-days-tarangire-serengeti-ngorongoro",
    badge: "Adventure pick",
    title: "4-Day Northern Safari Circuit",
    duration: "4 days, 3 nights",
    durationDays: 4,
    price: "On request",
    priceNum: 0,
    category: "Northern safari",
    type: "safari",
    circuit: "northern",
    highlights: [
      "Private Land Cruiser — window seat guaranteed",
      "Tarangire → Serengeti → Ngorongoro in one trip",
      "Optional hot air balloon over the Serengeti",
    ],
    image:
      "https://images.unsplash.com/photo-1716206701107-55b7f1f2c0e0?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "grand-safari-zanzibar-6d",
    route: "Ndutu → Ngorongoro → Tarangire → Stone Town",
    slug: "grand-safari-zanzibar-6-days",
    badge: "Premium experience",
    title: "Grand Safari & Zanzibar Town",
    duration: "6 days, 5 nights",
    durationDays: 6,
    price: "From $2,555",
    priceNum: 2555,
    category: "Combo",
    type: "combo",
    circuit: "northern",
    highlights: [
      "Ndutu — wildebeest migration calving grounds",
      "Ngorongoro Crater: lion, leopard & rhino",
      "Bonus 1 night in Zanzibar Stone Town",
    ],
    image:
      "https://plus.unsplash.com/premium_photo-1661894639801-a671abf61b43?q=80&w=1200&auto=format&fit=crop",
  },
];

const TYPE_TABS = [
  { value: "all", label: "All" },
  { value: "safaris", label: "Safaris" },
  { value: "island", label: "Island trips" },
  { value: "day-trips", label: "Day trips" },
  { value: "budget", label: "Budget" },
  { value: "premium", label: "Premium" },
] as const;

type TypeTab = (typeof TYPE_TABS)[number]["value"];

function matchesType(pkg: ZanziPackage, tab: TypeTab): boolean {
  if (tab === "all") return true;
  if (tab === "safaris") return pkg.type === "safari";
  if (tab === "island") return pkg.type === "island";
  if (tab === "day-trips") return pkg.durationDays === 1;
  if (tab === "budget") return pkg.priceNum > 0 && pkg.priceNum <= 700;
  if (tab === "premium") return pkg.priceNum >= 1500;
  return true;
}

function matchesPrice(pkg: ZanziPackage, price: string): boolean {
  if (price === "all") return true;
  if (price === "request") return pkg.priceNum === 0;
  if (price === "under-700") return pkg.priceNum > 0 && pkg.priceNum < 700;
  if (price === "700-1500") return pkg.priceNum >= 700 && pkg.priceNum <= 1500;
  if (price === "over-1500") return pkg.priceNum > 1500;
  return true;
}

function matchesDuration(pkg: ZanziPackage, duration: string): boolean {
  if (duration === "all") return true;
  if (duration === "1") return pkg.durationDays === 1;
  if (duration === "2-3") return pkg.durationDays >= 2 && pkg.durationDays <= 3;
  if (duration === "4plus") return pkg.durationDays >= 4;
  return true;
}

// ─── Card ─────────────────────────────────────────────────────────────────────

function PackageCard({ pkg }: { pkg: ZanziPackage }) {
  return (
    <Link
      to={`/packages/${pkg.slug}`}
      className="group flex flex-col rounded-2xl overflow-hidden bg-surface-container-low border border-on-surface/8 hover:border-on-surface/16 hover:bg-surface-container transition-colors duration-200"
      aria-label={`${pkg.title}, ${pkg.price}`}
    >
      <div className="aspect-[4/3] overflow-hidden bg-surface-container">
        <img alt={pkg.title} src={pkg.image} className="w-full h-full object-cover" loading="lazy" />
      </div>

      <div className="flex flex-col flex-1 p-5 md:p-6">
        <p className="relative flex items-center gap-2 font-mono text-xs text-outline pb-1.5">
          <span aria-hidden className="size-1.5 rounded-full bg-primary shrink-0" />
          <span className="truncate group-hover:text-on-surface-variant transition-colors duration-300">
            {pkg.route}
          </span>
          <span aria-hidden className="route-underline absolute left-0 right-0 bottom-0 h-px bg-primary/60" />
        </p>
        <h3 className="mt-3 font-headline text-2xl leading-tight text-on-surface">{pkg.title}</h3>
        <p className="mt-1 text-sm text-on-surface-variant">
          {pkg.duration} · {pkg.category}
        </p>

        <ul className="mt-4 mb-6 flex flex-col gap-1.5">
          {pkg.highlights.map((h, i) => (
            <li key={i} className="text-sm text-outline leading-snug">
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4 flex items-center justify-between border-t border-on-surface/8">
          <span className="font-mono text-sm text-on-surface tabular-nums">{pkg.price}</span>
          <span className="flex items-center gap-1.5 text-sm text-on-surface-variant group-hover:text-primary transition-colors duration-200">
            View trip
            <RiArrowRightLine className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function PackagesSection() {
  const [query, setQuery] = useState("");
  const [typeTab, setTypeTab] = useState<TypeTab>("all");
  const [price, setPrice] = useState("all");
  const [duration, setDuration] = useState("all");

  const filtered = useMemo(
    () =>
      ALL_PACKAGES.filter(
        (pkg) =>
          matchesType(pkg, typeTab) &&
          matchesPrice(pkg, price) &&
          matchesDuration(pkg, duration) &&
          (!query ||
            [pkg.title, pkg.category, pkg.circuit, ...pkg.highlights]
              .join(" ")
              .toLowerCase()
              .includes(query.toLowerCase())),
      ),
    [query, typeTab, price, duration],
  );

  return (
    <section className="py-20 md:py-28">
      {/* Heading */}
      <div className="mb-10 md:mb-12 max-w-2xl">
        <h2 className="font-headline leading-tight tracking-[-0.02em] text-4xl md:text-5xl">
Pick your <br />
          <span className="italic text-primary">wild</span>
</h2>
        <p className="mt-4 text-base text-on-surface-variant">
          Northern and southern safaris, island days and one trip that does both. Filter by
          length, budget or kind of trip.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 mb-10">
        {/* Row 1: Search + Selects */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-outline pointer-events-none" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search trips"
              className="pl-9 bg-surface-container-low border-on-surface/10 h-10 rounded-lg text-on-surface placeholder:text-outline font-body text-sm"
            />
          </div>

          <Select value={price} onValueChange={setPrice}>
            <SelectTrigger className="w-full sm:w-44 bg-surface-container-low border-on-surface/10 h-10 rounded-lg font-body text-sm text-on-surface">
              <SelectValue placeholder="All prices" />
            </SelectTrigger>
            <SelectContent className="bg-surface-dim border-outline-variant/20">
              <SelectItem value="all">All prices</SelectItem>
              <SelectItem value="under-700">Under $700</SelectItem>
              <SelectItem value="700-1500">$700 – $1,500</SelectItem>
              <SelectItem value="over-1500">$1,500+</SelectItem>
              <SelectItem value="request">On request</SelectItem>
            </SelectContent>
          </Select>

          <Select value={duration} onValueChange={setDuration}>
            <SelectTrigger className="w-full sm:w-44 bg-surface-container-low border-on-surface/10 h-10 rounded-lg font-body text-sm text-on-surface">
              <SelectValue placeholder="Any duration" />
            </SelectTrigger>
            <SelectContent className="bg-surface-dim border-outline-variant/20">
              <SelectItem value="all">Any duration</SelectItem>
              <SelectItem value="1">Day trip</SelectItem>
              <SelectItem value="2-3">2–3 days</SelectItem>
              <SelectItem value="4plus">4+ days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Row 2: Type filter tabs */}
        <ToggleGroup
          type="single"
          value={typeTab}
          onValueChange={(v) => v && setTypeTab(v as TypeTab)}
          variant="outline"
          size="sm"
          className="flex-wrap justify-start gap-2 w-full"
          spacing={2}
        >
          {TYPE_TABS.map(({ value, label }) => (
            <ToggleGroupItem
              key={value}
              value={value}
              className={cn(
                "h-8 px-3 rounded-lg font-label text-[13px] border-on-surface/10 text-on-surface-variant hover:text-on-surface data-[state=on]:border-on-surface/30 data-[state=on]:text-on-surface data-[state=on]:bg-surface-container-high",
              )}
            >
              {label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {/* Results count */}
      {filtered.length > 0 && (
        <p className="font-mono text-xs text-outline mb-6 tabular-nums">
          {filtered.length} of {ALL_PACKAGES.length} trips
        </p>
      )}

      {/* Staggered Grid */}
      {filtered.length === 0 ? (
        <Empty className="py-24 border-outline-variant/10 bg-surface-container">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <RiSearchLine />
            </EmptyMedia>
            <EmptyTitle className="font-headline text-xl text-on-surface">No packages match</EmptyTitle>
            <EmptyDescription>Try a shorter search or clear a filter</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      )}

      {/* CTA */}
      <div className="mt-10">
        <Button
          asChild
          variant="outline"
          className="h-10 px-4 rounded-lg border-on-surface/15 bg-transparent text-on-surface hover:bg-surface-container text-sm font-medium"
        >
          <Link to="/packages">View all packages</Link>
        </Button>
      </div>
    </section>
  );
}

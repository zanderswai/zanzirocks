import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type Status = "resident" | "rare" | "seasonal";

type Species = {
  name: string;
  note: string;
  status: Status;
  highlight?: boolean;
};

// eslint-disable-next-line react-refresh/only-export-components
export const SPECIES: Species[] = [
  { name: "African elephant",  note: "Largest land animal on earth",   status: "resident",  highlight: true },
  { name: "Lion",              note: "Apex predator of the savannah",   status: "resident",  highlight: true },
  { name: "Hippopotamus",      note: "Rufiji River resident",           status: "resident" },
  { name: "Nile crocodile",    note: "Ancient ambush predator",         status: "resident" },
  { name: "African buffalo",   note: "Up to 1,000-strong herds",        status: "resident" },
  { name: "Giraffe",           note: "Woodland & riverine edge",        status: "resident" },
  { name: "Leopard",           note: "Elusive nocturnal hunter",        status: "resident" },
  { name: "African wild dog",  note: "One of Africa's rarest predators",status: "rare",     highlight: true },
  { name: "Zebra",             note: "Dry-season grassland migrant",    status: "seasonal" },
  { name: "Spotted hyena",     note: "Clan-based night hunter",         status: "resident" },
  { name: "Impala",            note: "Most abundant antelope",          status: "resident" },
  { name: "Warthog",           note: "Grassland & thicket dweller",     status: "resident" },
];

const STATUS_STYLES: Record<Status, string> = {
  resident: "border-primary/25 text-primary/65",
  rare:     "border-on-surface/12 text-on-surface-variant",
  seasonal: "border-on-surface/12 text-on-surface-variant",
};

const STATUS_LABEL: Record<Status, string> = {
  resident: "Resident",
  rare:     "Rare Sighting",
  seasonal: "Seasonal",
};

function SpeciesCell({ species, index }: { species: Species; index: number }) {
  return (
    <div
      className={cn(
        "group relative p-6 flex flex-col gap-3 transition-colors duration-200",
        "hover:bg-surface-container-high",
        species.highlight && "bg-surface-container",
      )}
    >
      {/* Number */}
      <span className="font-label text-xs text-on-surface-variant/25 tabular-nums font-medium">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Name */}
      <h3
        className={cn(
          "font-headline text-xl leading-tight",
          species.highlight ? "text-white" : "text-on-surface",
        )}
      >
        {species.name}
      </h3>

      {/* Note */}
      <p className="font-label text-xs text-on-surface-variant/60 leading-relaxed">
        {species.note}
      </p>

      {/* Status badge */}
      <span className="font-mono text-xs text-on-surface-variant w-fit mt-auto">{STATUS_LABEL[species.status]}</span>

      {/* Highlight accent line */}
      {species.highlight && (
        <div className="absolute bottom-0 left-0 right-0 h-px bg-primary/20" />
      )}
    </div>
  );
}

export default function NyerereWildlifeSection() {
  return (
    <section className="mb-32 md:mb-48">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <p className="font-mono text-xs text-outline mb-4">Wildlife directory</p>
          <h2 className="font-headline leading-tight text-4xl md:text-5xl tracking-[-0.02em]">
Who you'll share <br />
            <span className="italic text-primary">the wild with.</span>
</h2>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4">
          {(Object.entries(STATUS_STYLES) as [Status, string][]).map(([status, style]) => (
            <div key={status} className="flex items-center gap-2">
              <div className={cn("size-1.5 rounded-full border", style)} />
              <span className="font-label text-xs text-on-surface-variant/60">
                {STATUS_LABEL[status]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Species grid */}
      <div className="rounded-xl overflow-hidden border border-outline-variant/10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 divide-x divide-y divide-outline-variant/10">
          {SPECIES.map((species, i) => (
            <SpeciesCell key={species.name} species={species} index={i} />
          ))}
        </div>
      </div>

      {/* African Wild Dog callout */}
      <div className="mt-6 rounded-xl border border-on-surface/12 bg-surface-container-high px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="size-1.5 rounded-full bg-surface-container-high shrink-0 mt-1 sm:mt-0" />
        <p className="text-on-surface-variant text-sm font-normal leading-relaxed">
          <span className="text-on-surface-variant font-medium">African wild dog — </span>
          Nyerere holds one of Africa's last significant wild dog populations.
          Fewer than 700 remain in East Africa. A sighting here is among the
          rarest wildlife encounters on the continent.
        </p>
      </div>

      <Separator className="mt-20 bg-outline-variant/10" />
    </section>
  );
}

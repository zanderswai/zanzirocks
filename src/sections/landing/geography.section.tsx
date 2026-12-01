import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Tooltip as MapTooltip,
  Polyline,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { formatCoords } from "@/lib/coords";

type DestType = "safari" | "island" | "gateway";

type MapDest = {
  id: string;
  name: string;
  heroTag: string;
  type: DestType;
  coords: [number, number];
  href: string;
};

const destinations: MapDest[] = [
  {
    id: "zanzibar",
    name: "Zanzibar Island",
    heroTag: "Where every trip starts",
    type: "island",
    coords: [-6.165, 39.202],
    href: "/destinations/zanzibar",
  },
  {
    id: "nyerere",
    name: "Nyerere National Park",
    heroTag: "Africa's largest national park",
    type: "safari",
    coords: [-9.6, 37.8],
    href: "/destinations/nyerere",
  },
  {
    id: "serengeti",
    name: "Serengeti",
    heroTag: "The great migration",
    type: "safari",
    coords: [-2.33, 34.83],
    href: "/destinations/serengeti",
  },
  {
    id: "ngorongoro",
    name: "Ngorongoro Crater",
    heroTag: "The world's largest intact caldera",
    type: "safari",
    coords: [-3.18, 35.59],
    href: "/destinations/ngorongoro",
  },
  {
    id: "tarangire",
    name: "Tarangire",
    heroTag: "Elephants and baobabs",
    type: "safari",
    coords: [-4.0, 36.0],
    href: "/destinations/tarangire",
  },
  {
    id: "lake-manyara",
    name: "Lake Manyara",
    heroTag: "Below the Rift Valley wall",
    type: "safari",
    coords: [-3.5, 35.83],
    href: "/destinations/lake-manyara",
  },
  {
    id: "mafia-island",
    name: "Mafia Island",
    heroTag: "Whale sharks, October to March",
    type: "island",
    coords: [-7.9, 39.85],
    href: "/destinations/mafia",
  },
  {
    id: "arusha",
    name: "Arusha",
    heroTag: "Gateway to the northern parks",
    type: "gateway",
    coords: [-3.37, 36.68],
    href: "/packages/northern-circuit-4-days-tarangire-serengeti-ngorongoro",
  },
] as const;

const TYPE_COLORS: Record<DestType, string> = {
  safari: "#e8c15a",
  island: "#8fbcb5",
  gateway: "#8c8374",
};

const TYPE_LABELS: Record<DestType, string> = {
  safari: "Safari park",
  island: "Island",
  gateway: "Gateway town",
};

/** The Grand Safari route (6 days) and the Mafia day trip, drawn as the signature route lines. */
const ROUTES: { id: string; label: string; points: [number, number][] }[] = [
  {
    id: "grand-safari",
    label: "Grand Safari, 6 days",
    points: [
      [-6.165, 39.202],
      [-2.95, 34.98],
      [-3.18, 35.59],
      [-3.85, 36.0],
      [-6.165, 39.202],
    ],
  },
  {
    id: "mafia",
    label: "Mafia day trip",
    points: [
      [-6.165, 39.202],
      [-7.92, 39.67],
    ],
  },
];

const LEGEND_TYPES: DestType[] = ["safari", "island", "gateway"];

const TANZANIA_CENTER: [number, number] = [-6.3, 35.0];
const TANZANIA_BOUNDS: [[number, number], [number, number]] = [
  [-13, 28],
  [0, 43],
];

// ─── Legend ───────────────────────────────────────────────────────────────────

function Legend() {
  return (
    <div className="absolute bottom-4 left-4 z-[1000] bg-surface-container-low/95 rounded-xl border border-on-surface/8 p-4 flex flex-col gap-2">
      <div className="flex items-center gap-2.5">
        <span className="w-4 border-t border-dashed border-primary shrink-0" />
        <span className="text-on-surface text-[13px]">Grand Safari route</span>
      </div>
      {LEGEND_TYPES.map((type) => (
        <div key={type} className="flex items-center gap-2.5">
          <span
            className="size-2 rounded-full shrink-0 ml-1 mr-1"
            style={{ backgroundColor: TYPE_COLORS[type] }}
          />
          <span className="text-on-surface text-[13px]">
            {TYPE_LABELS[type]}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Destination marker ────────────────────────────────────────────────────────

type MarkerProps = {
  dest: MapDest;
  onNavigate: (href: string) => void;
};

function DestinationMarker({ dest, onNavigate }: MarkerProps) {
  const icon = useMemo(() => {
    const color = TYPE_COLORS[dest.type];
    return L.divIcon({
      className: "",
      html: `
        <div class="map-pin-wrapper" title="${dest.name}">
          <div class="map-pin-ring" style="background:${color}"></div>
          <div class="map-pin-dot"  style="background:${color}"></div>
        </div>
      `,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
      tooltipAnchor: [0, -14],
    });
  }, [dest.type, dest.name]);

  return (
    <Marker
      position={dest.coords}
      icon={icon}
      eventHandlers={{ click: () => onNavigate(dest.href) }}
    >
      <MapTooltip direction="top" offset={[0, -6]} className="map-tooltip">
        <span className="map-tooltip-name">{dest.name}</span>
        <span className="map-tooltip-tag">{dest.heroTag}</span>
        <span className="map-tooltip-coords">{formatCoords(dest.coords)}</span>
      </MapTooltip>
    </Marker>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function GeographySection() {
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Heading */}
        <div className="mb-10 md:mb-12 max-w-2xl">
          <h2 className="font-headline leading-tight tracking-[-0.02em] text-4xl md:text-5xl">
            Tanzania,{" "}
            <span className="italic text-primary">all in one place</span>
          </h2>
          <p className="mt-4 text-base text-on-surface-variant">
            Eight places, all reached from Stone Town by light aircraft, road or
            boat. Select a pin to open that place.
          </p>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        {/* Map container */}
        <div
          className="relative rounded-2xl overflow-hidden border border-on-surface/8"
          style={{ height: 580, isolation: "isolate" }}
        >
          <MapContainer
            center={TANZANIA_CENTER}
            zoom={6}
            minZoom={5}
            maxZoom={13}
            maxBounds={TANZANIA_BOUNDS}
            maxBoundsViscosity={0.75}
            className="h-full w-full"
            zoomControl
            scrollWheelZoom
            attributionControl={false}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png"
              subdomains="abcd"
              maxZoom={20}
            />
            {ROUTES.map((r) => (
              <Polyline
                key={r.id}
                positions={r.points}
                pathOptions={{
                  color: r.id === "grand-safari" ? "#e8c15a" : "#8fbcb5",
                  weight: 1.5,
                  opacity: 0.8,
                  dashArray: "4 6",
                  className: "map-route",
                }}
              />
            ))}
            {destinations.map((dest) => (
              <DestinationMarker
                key={dest.id}
                dest={dest}
                onNavigate={navigate}
              />
            ))}
          </MapContainer>

          <Legend />

          {/* Attribution */}
          <p className="absolute bottom-2 right-3 z-[1000] text-xs text-outline select-none pointer-events-none">
            © OpenStreetMap contributors · © CARTO
          </p>
        </div>
      </div>
    </section>
  );
}

import { ALL_PACKAGES } from "@/sections/landing/packages.section";
import { destinations } from "@/sections/landing/pillars.section";

/**
 * Content for package and destination pages that are rendered from a shared
 * template. Every fact here already appears elsewhere on the site (package
 * cards, destination pages); nothing new is claimed.
 */

export type TripPage = {
  slug: string;
  /** Headline: plain lead, then the highlighted phrase */
  lead: string;
  highlight: string;
  intro: string;
  mode: string;
  departs: string;
  stops: { title: string; place: string }[];
  places: string[];
  image: string;
  imageAlt: string;
};

export const TRIP_PAGES: TripPage[] = [
  {
    slug: "nyerere-selous-safari-from-dar-3-days",
    lead: "Nyerere, by road",
    highlight: "from Dar es Salaam.",
    intro:
      "The budget way into Africa's largest national park. A five-hour drive from Dar es Salaam brings you to the Rufiji River, with sunset on its sandbanks and an early-morning walking safari with armed rangers.",
    mode: "Road from Dar es Salaam",
    departs: "Dar es Salaam",
    stops: [
      { title: "Five-hour overland drive through wild Tanzania", place: "Dar es Salaam → Nyerere" },
      { title: "Sunset on the Rufiji River sandbanks", place: "Rufiji River" },
      { title: "Early-morning walking safari with armed rangers", place: "Nyerere National Park" },
    ],
    places: ["nyerere"],
    image:
      "https://images.unsplash.com/photo-1588445599591-efe468e9c3ce?q=80&w=2400&auto=format&fit=crop",
    imageAlt: "Riverbank in Nyerere National Park",
  },
  {
    slug: "southern-safari-zanzibar-selous-3-days",
    lead: "Zanzibar to Selous.",
    highlight: "Fly, then drive.",
    intro:
      "A southern safari that starts on the island. Fly from Zanzibar to Dar es Salaam, continue by road into Selous for a full day of game drives across Big Five territory, then fly back to Zanzibar.",
    mode: "Flight, then road",
    departs: "Zanzibar",
    stops: [
      { title: "Fly Zanzibar → Dar es Salaam, then road into Selous", place: "Zanzibar → Dar → Selous" },
      { title: "Full-day game drive across Big Five territory", place: "Nyerere (Selous)" },
      { title: "Return flight from Dar es Salaam to Zanzibar", place: "Dar → Zanzibar" },
    ],
    places: ["nyerere", "zanzibar"],
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=2400&auto=format&fit=crop",
    imageAlt: "Game drive in the Selous section of Nyerere National Park",
  },
  {
    slug: "tarangire-ngorongoro-lake-manyara-3-days",
    lead: "Elephants. Crater.",
    highlight: "Tree-climbing lions.",
    intro:
      "Three northern parks in three days: Tarangire's elephant herds, a full-day descent into Ngorongoro Crater, and Lake Manyara, known for its tree-climbing lions and flamingo flocks.",
    mode: "Road, private 4WD",
    departs: "Arusha",
    stops: [
      { title: "Tarangire: Africa's largest elephant herds", place: "Tarangire National Park" },
      { title: "Full-day descent into Ngorongoro Crater, Big Five in one caldera", place: "Ngorongoro" },
      { title: "Lake Manyara's tree-climbing lions and flamingo flocks", place: "Lake Manyara" },
    ],
    places: ["tarangire", "ngorongoro", "lake-manyara"],
    image:
      "https://images.unsplash.com/photo-1565639828644-ff8e088ebfa8?q=80&w=2400&auto=format&fit=crop",
    imageAlt: "Elephants in Tarangire National Park",
  },
];

export type PlacePage = {
  id: string;
  lead: string;
  highlight: string;
  nearby: string[];
};

export const PLACE_PAGES: PlacePage[] = [
  {
    id: "lake-manyara",
    lead: "A lake at the foot",
    highlight: "of the Rift Valley.",
    nearby: ["tarangire", "ngorongoro", "serengeti"],
  },
];

export const pkgBySlug = (slug: string) => ALL_PACKAGES.find((p) => p.slug === slug);
export const placeById = (id: string) => destinations.find((d) => d.id === id);

/** Destination pages that exist, keyed by the id used in the destination data. */
export const PLACE_HREF: Record<string, string> = {
  zanzibar: "/destinations/zanzibar",
  nyerere: "/destinations/nyerere",
  serengeti: "/destinations/serengeti",
  ngorongoro: "/destinations/ngorongoro",
  tarangire: "/destinations/tarangire",
  "lake-manyara": "/destinations/lake-manyara",
  "mafia-island": "/destinations/mafia",
};

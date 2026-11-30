import { ALL_PACKAGES } from "@/sections/landing/packages.section";
import { destinations } from "@/sections/landing/pillars.section";
import { DAYS as GRAND_DAYS } from "@/sections/packages/grand-safari/itinerary.section";
import { DAYS as NORTHERN_DAYS } from "@/sections/packages/northern-circuit/itinerary.section";
import { DAYS as NYERERE_DAYS } from "@/sections/packages/nyerere-fly-in/itinerary.section";
import { DAYS as SERENGETI_DAYS } from "@/sections/packages/serengeti-ngorongoro/itinerary.section";
import { STEPS as WHALE_STEPS } from "@/sections/packages/whale-shark/itinerary.section";
import { EXPERIENCES } from "@/sections/destinations/zanzibar/experiences.section";
import { SPECIES } from "@/sections/destinations/nyerere/wildlife.section";
import { BIG_FIVE } from "@/sections/destinations/ngorongoro/big-five.section";
import { TOPICS } from "@/sections/pages/blog.page";

// ─── Index ────────────────────────────────────────────────────────────────────

export type SearchKind = "Trip" | "Day" | "Place" | "Experience" | "Wildlife" | "Page";

export type SearchEntry = {
  id: string;
  kind: SearchKind;
  title: string;
  /** One short line in mono: route, days and price, coordinates, time */
  meta: string;
  /** Longer text shown under the title and searched with less weight */
  body: string;
  href: string;
  image?: string;
  /** Extra words people might type that aren't in the visible text */
  keywords?: string;
};

/** Words people search for that a place's own copy might not lead with. */
const PLACE_KEYWORDS: Record<string, string> = {
  zanzibar: "stone town unguja spice island beach beaches nungwi kendwa",
  serengeti: "migration wildebeest calving big cats lion cheetah ndutu seronera",
  ngorongoro: "crater caldera big five rhino",
  tarangire: "elephants baobab baobabs",
  nyerere: "selous rufiji river boat safari wild dog",
  "lake-manyara": "manyara flamingo tree climbing lions rift valley",
  "mafia-island": "mafia whale sharks snorkelling snorkeling diving marine park",
};

/** Package pages that exist; the other packages fall back to the package list. */
const PACKAGE_PAGES: Record<string, string> = {
  "nyerere-fly-in-safari-3-days": "/packages/nyerere-fly-in-safari-3-days",
  "serengeti-ngorongoro-safari-3-days": "/packages/serengeti-ngorongoro-safari-3-days",
  "mafia-island-whale-shark-adventure-day-trip": "/packages/mafia-island-whale-shark-adventure-day-trip",
  "northern-circuit-4-days-tarangire-serengeti-ngorongoro":
    "/packages/northern-circuit-4-days-tarangire-serengeti-ngorongoro",
  "grand-safari-zanzibar-6-days": "/packages/grand-safari-zanzibar-6-days",
  "nyerere-selous-safari-from-dar-3-days": "/packages/nyerere-selous-safari-from-dar-3-days",
  "southern-safari-zanzibar-selous-3-days": "/packages/southern-safari-zanzibar-selous-3-days",
  "tarangire-ngorongoro-lake-manyara-3-days": "/packages/tarangire-ngorongoro-lake-manyara-3-days",
};

const tripHref = (slug: string) => PACKAGE_PAGES[slug] ?? "/packages";

const PLACE_PAGES = new Set(
  ["zanzibar", "nyerere", "serengeti", "ngorongoro", "tarangire", "lake-manyara", "mafia"].map((p) => `/destinations/${p}`),
);
const placeHref = (href: string) => (PLACE_PAGES.has(href) ? href : "/destinations");

const itinerary = (
  name: string,
  slug: string,
  days: { day: string; title: string; location: string; items: string[] }[],
): SearchEntry[] =>
  days.map((d) => ({
    id: `${slug}-${d.day}`,
    kind: "Day",
    title: d.title,
    meta: `${name} · ${d.day} · ${d.location}`,
    body: d.items.join(" · "),
    href: `${tripHref(slug)}#itinerary`,
  }));

const PAGES: SearchEntry[] = [
  { id: "p-packages", kind: "Page", title: "All packages", meta: "/packages", body: "Every trip we run with prices, filterable by length, budget and kind of trip.", href: "/packages", keywords: "tours trips safaris prices book" },
  { id: "p-destinations", kind: "Page", title: "All destinations", meta: "/destinations", body: "Six places across Tanzania: four parks and two islands.", href: "/destinations", keywords: "places parks islands map" },
  { id: "p-about", kind: "Page", title: "About ZanziRocks", meta: "/about", body: "A small team from Stone Town, and how we run trips.", href: "/about", keywords: "team company who we are guides" },
  { id: "p-contact", kind: "Page", title: "Plan your trip", meta: "/contact", body: "Send your dates and we'll match a trip to them, or message us on WhatsApp.", href: "/contact", keywords: "contact book enquiry whatsapp email quote" },
  { id: "p-blog", kind: "Page", title: "Stories from the wild", meta: "/blog", body: "Writing about East Africa from our guides and guests.", href: "/blog", keywords: "blog articles stories news" },
  ...TOPICS.map((t) => ({
    id: `topic-${t.label}`,
    kind: "Page" as const,
    title: t.label,
    meta: "Blog topic",
    body: t.desc,
    href: "/blog",
  })),
];

export const SEARCH_INDEX: SearchEntry[] = [
  ...ALL_PACKAGES.map((p) => ({
    id: p.id,
    kind: "Trip" as const,
    title: p.title,
    meta: `${p.route} · ${p.duration} · ${p.price}`,
    body: p.highlights.join(" · "),
    href: tripHref(p.slug),
    image: p.image,
    keywords: `${p.category} ${p.circuit} ${p.type} ${p.durationDays} days package tour safari`,
  })),
  ...destinations.map((d) => ({
    id: `place-${d.id}`,
    kind: "Place" as const,
    title: d.name,
    meta: d.heroTag,
    body: `${d.description} ${d.highlights.join(" · ")}`,
    href: placeHref(d.href),
    image: d.image,
    keywords: `${d.type} destination ${PLACE_KEYWORDS[d.id] ?? ""}`,
  })),
  ...itinerary("Grand Safari", "grand-safari-zanzibar-6-days", GRAND_DAYS),
  ...itinerary("Northern Circuit", "northern-circuit-4-days-tarangire-serengeti-ngorongoro", NORTHERN_DAYS),
  ...itinerary("Nyerere fly-in", "nyerere-fly-in-safari-3-days", NYERERE_DAYS),
  ...itinerary("Serengeti & Ngorongoro", "serengeti-ngorongoro-safari-3-days", SERENGETI_DAYS),
  ...WHALE_STEPS.map((s) => ({
    id: `whale-${s.time}`,
    kind: "Day" as const,
    title: s.title,
    meta: `Mafia whale sharks · ${s.time}`,
    body: s.desc,
    href: "/packages/mafia-island-whale-shark-adventure-day-trip#itinerary",
  })),
  ...EXPERIENCES.map((e) => ({
    id: `exp-${e.title}`,
    kind: "Experience" as const,
    title: e.title,
    meta: `Zanzibar · ${e.tag}`,
    body: e.desc,
    href: "/destinations/zanzibar",
  })),
  ...BIG_FIVE.map((a) => ({
    id: `big5-${a.name}`,
    kind: "Wildlife" as const,
    title: a.name,
    meta: `Ngorongoro · ${a.latin}`,
    body: a.desc,
    href: "/destinations/ngorongoro",
    image: a.image,
    keywords: "big five animals",
  })),
  ...SPECIES.map((s) => ({
    id: `nyerere-${s.name}`,
    kind: "Wildlife" as const,
    title: s.name,
    meta: `Nyerere · ${s.status}`,
    body: s.note,
    href: "/destinations/nyerere",
    keywords: "animals",
  })),
  ...PAGES,
];

export const KIND_ORDER: SearchKind[] = ["Trip", "Place", "Day", "Experience", "Wildlife", "Page"];

export const KIND_LABEL: Record<SearchKind, string> = {
  Trip: "Trips",
  Place: "Places",
  Day: "Itinerary days",
  Experience: "Experiences",
  Wildlife: "Wildlife",
  Page: "Pages",
};

export const SUGGESTIONS = ["whale sharks", "migration", "Ngorongoro", "Stone Town", "fly-in", "leopard"];

// ─── Ranking ──────────────────────────────────────────────────────────────────

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9$]+/g, " ")
    .trim();

/** Light stemming so "sharks" finds "shark" and "safaris" finds "safari". */
const stem = (w: string) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w);

export const tokenize = (q: string) => norm(q).split(" ").filter(Boolean).map(stem);

type Prepared = SearchEntry & { _title: string; _meta: string; _body: string; _kw: string };
const PREPARED: Prepared[] = SEARCH_INDEX.map((e) => ({
  ...e,
  _title: norm(e.title),
  _meta: norm(e.meta),
  _body: norm(e.body),
  _kw: norm(e.keywords ?? ""),
}));

const hasWordPrefix = (text: string, token: string) =>
  text.startsWith(token) || text.includes(` ${token}`);

const KIND_BOOST: Record<SearchKind, number> = {
  Trip: 1.3,
  Place: 1.25,
  Day: 0.75,
  Experience: 1,
  Wildlife: 1,
  Page: 0.9,
};

function scoreToken(e: Prepared, t: string): number {
  let s = 0;
  if (hasWordPrefix(e._title, t)) s += 8;
  else if (e._title.includes(t)) s += 4;
  if (hasWordPrefix(e._meta, t)) s += e.kind === "Day" ? 1 : 4;
  if (hasWordPrefix(e._kw, t)) s += 3;
  if (hasWordPrefix(e._body, t)) s += 2;
  else if (t.length > 3 && e._body.includes(t)) s += 1;
  return s;
}

export type SearchResult = SearchEntry & { score: number };

/** Every word must match somewhere; titles count most, then meta, keywords, body. */
export function search(query: string, limit = Infinity): SearchResult[] {
  const tokens = tokenize(query);
  if (!tokens.length) return [];
  const phrase = norm(query);
  const results: SearchResult[] = [];
  for (const e of PREPARED) {
    let total = 0;
    let all = true;
    for (const t of tokens) {
      const s = scoreToken(e, t);
      if (!s) {
        all = false;
        break;
      }
      total += s;
    }
    if (!all) continue;
    if (tokens.length > 1 && e._title.includes(phrase)) total += 6;
    if (e._title === phrase) total += 16;
    else if (e._title.startsWith(phrase)) total += 12;
    results.push({ ...e, score: total * KIND_BOOST[e.kind] });
  }
  results.sort((a, b) => b.score - a.score || KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));
  return results.slice(0, limit);
}

/** Split text into plain and matched parts, for <mark>-ing the words that matched. */
export function highlight(text: string, query: string): { text: string; hit: boolean }[] {
  const tokens = tokenize(query).filter((t) => t.length > 1);
  if (!tokens.length) return [{ text, hit: false }];
  const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(${escaped.join("|")})[\\p{L}\\p{N}]*`, "giu");
  const out: { text: string; hit: boolean }[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ text: text.slice(last, i), hit: false });
    out.push({ text: m[0], hit: true });
    last = i + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last), hit: false });
  return out;
}

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RiArrowRightLine, RiSearchLine } from "@remixicon/react";
import { cn } from "@/lib/utils";
import { KIND_LABEL, KIND_ORDER, search, SEARCH_INDEX, SUGGESTIONS, type SearchEntry } from "@/lib/search";
import Highlight from "./highlight";

const QUICK = SEARCH_INDEX.filter((e) =>
  ["grand-safari-zanzibar-6d", "mafia-whale-shark-day", "place-serengeti", "place-zanzibar", "p-contact"].includes(e.id),
);

/** Command-palette search over trips, places, itinerary days, wildlife and pages. */
export default function SearchDialog({
  initialQuery = "",
  onClose,
}: {
  initialQuery?: string;
  onClose: () => void;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const navigate = useNavigate();

  const all = useMemo(() => search(query), [query]);
  const results = all.slice(0, 8);
  const flat: SearchEntry[] = query.trim() ? results : QUICK;

  // With a query: one list in rank order, each row labelled. Empty: suggestions grouped by kind.
  const groups = useMemo(() => {
    if (query.trim()) return [{ kind: null, items: flat }];
    const byKind = new Map<string, SearchEntry[]>();
    for (const r of flat) byKind.set(r.kind, [...(byKind.get(r.kind) ?? []), r]);
    return KIND_ORDER.filter((k) => byKind.has(k)).map((k) => ({ kind: k, items: byKind.get(k)! }));
  }, [flat, query]);
  const ordered = groups.flatMap((g) => g.items);

  useEffect(() => {
    inputRef.current?.focus();
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (href: string) => {
    onClose();
    navigate(href);
  };
  const seeAll = () => go(`/search?q=${encodeURIComponent(query.trim())}`);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, ordered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const pick = ordered[active];
      if (pick) go(pick.href);
      else if (query.trim()) seeAll();
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div className="search-dialog fixed inset-0 z-[60]" role="presentation">
      <div className="search-backdrop absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search ZanziRocks"
        className="search-panel relative mx-auto mt-4 md:mt-[12vh] w-[calc(100%-2rem)] max-w-2xl rounded-2xl bg-surface-container-low border border-on-surface/10 shadow-lg shadow-black/40 overflow-hidden"
      >
        <div className="flex items-center gap-3 px-5 h-16 border-b border-on-surface/8">
          <RiSearchLine className="size-[18px] text-outline shrink-0" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search trips, places, wildlife"
            className="flex-1 bg-transparent outline-none text-lg text-on-surface placeholder:text-outline"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={ordered[active] ? `${listId}-${active}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
          />
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-xs text-outline border border-on-surface/12 rounded-md px-1.5 py-0.5 hover:text-on-surface"
          >
            Esc
          </button>
        </div>

        <div ref={listRef} id={listId} role="listbox" className="max-h-[60vh] overflow-y-auto py-2">
          {!query.trim() && (
            <div className="px-5 pt-2 pb-3">
              <p className="font-mono text-xs text-outline mb-2">Try</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setQuery(s);
                      setActive(0);
                      inputRef.current?.focus();
                    }}
                    className="h-8 px-3 rounded-lg border border-on-surface/10 text-[13px] text-on-surface-variant hover:text-on-surface hover:border-on-surface/25 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {query.trim() && ordered.length === 0 && (
            <div className="px-5 py-8">
              <p className="text-on-surface">Nothing matches “{query.trim()}”</p>
              <p className="mt-1 text-sm text-on-surface-variant">
                Try a place, an animal or a trip length, like “3 days”
              </p>
            </div>
          )}

          {groups.map((g) => (
            <div key={g.kind ?? "results"} role="group" aria-label={g.kind ? KIND_LABEL[g.kind] : "Results"} className="pt-2">
              {g.kind && (
                <p className="px-5 pb-1 font-mono text-xs text-outline">
                  Popular {KIND_LABEL[g.kind].toLowerCase()}
                </p>
              )}
              {g.items.map((r) => {
                const i = ordered.indexOf(r);
                const isActive = i === active;
                return (
                  <Link
                    key={r.id}
                    id={`${listId}-${i}`}
                    data-index={i}
                    role="option"
                    aria-selected={isActive}
                    to={r.href}
                    onClick={onClose}
                    onMouseMove={() => setActive(i)}
                    className={cn(
                      "flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg transition-colors duration-150",
                      isActive ? "bg-surface-container-high" : "",
                    )}
                  >
                    <span className="flex-1 min-w-0">
                      <span className="block text-[15px] text-on-surface truncate">
                        <Highlight text={r.title} query={query} />
                      </span>
                      <span className="block font-mono text-xs text-outline truncate">{r.meta}</span>
                    </span>
                    {!g.kind && (
                      <span className="hidden sm:block font-mono text-xs text-outline shrink-0">
                        {r.kind === "Day" ? "Itinerary" : r.kind}
                      </span>
                    )}
                    <RiArrowRightLine
                      aria-hidden
                      className={cn("size-4 shrink-0 transition-opacity", isActive ? "opacity-100 text-primary" : "opacity-0")}
                    />
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 px-5 h-11 border-t border-on-surface/8">
          <p className="hidden sm:block font-mono text-xs text-outline">↑ ↓ to move · ↵ to open</p>
          {query.trim() && all.length > 0 ? (
            <button
              type="button"
              onClick={seeAll}
              className="inline-flex items-center gap-1.5 text-[13px] text-on-surface-variant hover:text-primary transition-colors ml-auto"
            >
              See all {all.length} results
              <RiArrowRightLine className="size-4" />
            </button>
          ) : (
            <span />
          )}
        </div>
      </div>
    </div>
  );
}

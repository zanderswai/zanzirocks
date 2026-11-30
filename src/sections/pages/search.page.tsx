import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { RiArrowRightLine, RiSearchLine } from "@remixicon/react";
import { cn } from "@/lib/utils";
import { KIND_LABEL, KIND_ORDER, search, SUGGESTIONS, type SearchKind } from "@/lib/search";
import Highlight from "@/components/search/highlight";

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  const [kind, setKind] = useState<SearchKind | "All">("All");
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the URL in step with the box, so results can be shared and the back button works.
  useEffect(() => {
    const t = window.setTimeout(() => {
      const q = query.trim();
      if (q !== urlQuery) setParams(q ? { q } : {}, { replace: true });
    }, 250);
    return () => window.clearTimeout(t);
  }, [query, urlQuery, setParams]);

  useEffect(() => {
    document.title = query.trim() ? `“${query.trim()}” · Search · ZanziRocks` : "Search · ZanziRocks";
  }, [query]);

  const results = useMemo(() => search(query), [query]);
  const counts = useMemo(() => {
    const c = new Map<SearchKind, number>();
    for (const r of results) c.set(r.kind, (c.get(r.kind) ?? 0) + 1);
    return c;
  }, [results]);
  const activeKind = kind !== "All" && counts.has(kind) ? kind : "All";
  const shown = activeKind === "All" ? results : results.filter((r) => r.kind === activeKind);
  const q = query.trim();

  return (
    <main className="max-w-6xl mx-auto px-6 md:px-8 pt-36 md:pt-40 pb-24 min-h-svh">
      <h1 className="font-headline text-[2.5rem] md:text-6xl leading-[1.05] tracking-[-0.02em]">
        Find your{" "}
        <span className="italic text-primary">wild</span>
      </h1>

      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          inputRef.current?.blur();
        }}
        className="mt-8 flex items-center gap-3 h-14 px-5 rounded-xl border border-on-surface/12 bg-surface-container-low focus-within:border-on-surface/30 transition-colors"
      >
        <RiSearchLine className="size-5 text-outline shrink-0" aria-hidden />
        <label htmlFor="site-search" className="sr-only">
          Search
        </label>
        <input
          id="site-search"
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search trips, places, wildlife"
          autoFocus={!urlQuery}
          autoComplete="off"
          enterKeyHint="search"
          className="flex-1 bg-transparent outline-none text-lg text-on-surface placeholder:text-outline [&::-webkit-search-cancel-button]:hidden"
        />
        {q && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="text-[13px] text-on-surface-variant hover:text-on-surface"
          >
            Clear
          </button>
        )}
      </form>

      {/* Filters */}
      {q && results.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter results">
          {(["All", ...KIND_ORDER.filter((k) => counts.has(k))] as const).map((k) => {
            const n = k === "All" ? results.length : counts.get(k)!;
            const on = activeKind === k;
            return (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setKind(k)}
                className={cn(
                  "h-8 px-3 rounded-lg border text-[13px] transition-colors inline-flex items-center gap-2",
                  on
                    ? "border-on-surface/30 bg-surface-container-high text-on-surface"
                    : "border-on-surface/10 text-on-surface-variant hover:text-on-surface",
                )}
              >
                {k === "All" ? "All" : KIND_LABEL[k]}
                <span className="font-mono text-xs text-outline tabular-nums">{n}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Results */}
      {q && (
        <p className="mt-8 font-mono text-xs text-outline tabular-nums" aria-live="polite">
          {results.length === 0
            ? `No results for “${q}”`
            : `${shown.length} result${shown.length === 1 ? "" : "s"} for “${q}”`}
        </p>
      )}

      {q && shown.length > 0 && (
        <ol className="mt-3 border-t border-on-surface/8">
          {shown.map((r) => (
            <li key={r.id} className="border-b border-on-surface/8">
              <Link
                to={r.href}
                className="group grid grid-cols-[1fr_auto] md:grid-cols-[96px_1fr_auto] items-center gap-4 md:gap-6 py-5 -mx-3 px-3 rounded-xl hover:bg-surface-container-low transition-colors"
              >
                <div className="hidden md:block w-24 aspect-[4/3] rounded-lg overflow-hidden bg-surface-container">
                  {r.image ? (
                    <img src={r.image} alt="" loading="lazy" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full grid place-items-center font-mono text-xs text-outline">
                      {KIND_LABEL[r.kind]}
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs text-outline mb-1">
                    <span className="text-on-surface-variant">{r.kind === "Day" ? "Itinerary" : r.kind}</span> ·{" "}
                    {r.meta}
                  </p>
                  <h2 className="font-headline text-xl md:text-2xl text-on-surface leading-snug">
                    <Highlight text={r.title} query={q} />
                  </h2>
                  <p className="mt-1 text-sm text-on-surface-variant leading-relaxed line-clamp-2">
                    <Highlight text={r.body} query={q} />
                  </p>
                </div>
                <RiArrowRightLine
                  aria-hidden
                  className="size-5 text-outline group-hover:text-primary group-hover:translate-x-0.5 transition-[color,transform] duration-200"
                />
              </Link>
            </li>
          ))}
        </ol>
      )}

      {/* Empty and no-result states */}
      {(!q || results.length === 0) && (
        <div className="mt-10">
          <p className="font-mono text-xs text-outline mb-3">{q ? "Try one of these instead" : "Popular searches"}</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="h-9 px-3.5 rounded-lg border border-on-surface/10 text-sm text-on-surface-variant hover:text-on-surface hover:border-on-surface/25 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
          {q && (
            <p className="mt-8 text-sm text-on-surface-variant">
              Looking for something we don't list?{" "}
              <Link to="/contact" className="text-on-surface underline underline-offset-4 hover:text-primary">
                Ask us directly
              </Link>
            </p>
          )}
        </div>
      )}
    </main>
  );
}

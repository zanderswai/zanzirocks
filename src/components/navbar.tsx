import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { RiArrowRightLine, RiSearchLine, RiWhatsappLine } from "@remixicon/react";
import SearchDialog from "@/components/search/search-dialog";
import { cn } from "@/lib/utils";
import { formatCoords, PLACE_COORDS } from "@/lib/coords";

// ─── Data ─────────────────────────────────────────────────────────────────────

type SubItem = { label: string; href: string; meta: string; image: string };
type Section = {
  id: string;
  label: string;
  href: string;
  blurb: string;
  image: string;
  items?: SubItem[];
};

const u = (id: string, w = 900) =>
  `https://${id.startsWith("premium") ? "plus" : "images"}.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

const SECTIONS: Section[] = [
  {
    id: "packages",
    label: "Packages",
    href: "/packages",
    blurb: "Eight trips, from a day to six, priced before you go",
    image: u("premium_photo-1661894639801-a671abf61b43"),
    items: [
      {
        label: "Grand Safari & Zanzibar Town",
        href: "/packages/grand-safari-zanzibar-6-days",
        meta: "6 days · from $2,555",
        image: u("premium_photo-1661894639801-a671abf61b43"),
      },
      {
        label: "Northern Circuit",
        href: "/packages/northern-circuit-4-days-tarangire-serengeti-ngorongoro",
        meta: "4 days · on request",
        image: u("photo-1716206701107-55b7f1f2c0e0"),
      },
      {
        label: "Serengeti & Ngorongoro",
        href: "/packages/serengeti-ngorongoro-safari-3-days",
        meta: "3 days · from $1,589",
        image: u("photo-1516426122078-c23e76319801"),
      },
      {
        label: "Nyerere fly-in safari",
        href: "/packages/nyerere-fly-in-safari-3-days",
        meta: "3 days · from $620",
        image: u("photo-1695367255234-2cb7fbc6425b"),
      },
      {
        label: "Tarangire, Ngorongoro & Manyara",
        href: "/packages/tarangire-ngorongoro-lake-manyara-3-days",
        meta: "3 days · on request",
        image: u("photo-1565639828644-ff8e088ebfa8"),
      },
      {
        label: "Southern Safari to Selous",
        href: "/packages/southern-safari-zanzibar-selous-3-days",
        meta: "3 days · from $1,200",
        image: u("photo-1516026672322-bc52d61a55d5"),
      },
      {
        label: "Nyerere from Dar es Salaam",
        href: "/packages/nyerere-selous-safari-from-dar-3-days",
        meta: "3 days · from $620",
        image: u("photo-1588445599591-efe468e9c3ce"),
      },
      {
        label: "Mafia whale sharks",
        href: "/packages/mafia-island-whale-shark-adventure-day-trip",
        meta: "Day trip · from $550",
        image: u("photo-1621583628955-42fbc37bf424"),
      },
    ],
  },
  {
    id: "destinations",
    label: "Destinations",
    href: "/destinations",
    blurb: "Five parks and two islands, all reached from Stone Town",
    image: u("photo-1644968519459-884c0c8b47d4"),
    items: [
      { label: "Zanzibar", href: "/destinations/zanzibar", meta: formatCoords(PLACE_COORDS.zanzibar), image: u("photo-1644968519459-884c0c8b47d4") },
      { label: "Serengeti", href: "/destinations/serengeti", meta: formatCoords(PLACE_COORDS.serengeti), image: u("photo-1721840432289-d0041522103d") },
      { label: "Ngorongoro", href: "/destinations/ngorongoro", meta: formatCoords(PLACE_COORDS.ngorongoro), image: u("photo-1516426122078-c23e76319801") },
      { label: "Tarangire", href: "/destinations/tarangire", meta: formatCoords(PLACE_COORDS.tarangire), image: u("photo-1565639828644-ff8e088ebfa8") },
      { label: "Nyerere", href: "/destinations/nyerere", meta: formatCoords(PLACE_COORDS.nyerere), image: u("photo-1695367255234-2cb7fbc6425b") },
      { label: "Lake Manyara", href: "/destinations/lake-manyara", meta: formatCoords(PLACE_COORDS["lake-manyara"]), image: u("photo-1517016006573-2eefaa2f5b63") },
      { label: "Mafia Island", href: "/destinations/mafia", meta: formatCoords(PLACE_COORDS.mafia), image: u("premium_photo-1670349272577-58ee4aad079b") },
    ],
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    blurb: "A small team from Stone Town, and how we run trips",
    image: "/images/sail-boat-znz.jpg",
  },
  {
    id: "blog",
    label: "Blog",
    href: "/blog",
    blurb: "Stories and notes from the road",
    image: "/images/wallpaper-2.jpg",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    blurb: "Send your dates and we'll match a trip to them",
    image: "/images/wallpaper.jpg",
  },
];

const WHATSAPP = "https://wa.me/+255750908776";
const SHORTCUT =
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl K";

// ─── Hooks ────────────────────────────────────────────────────────────────────

/** Hide the bar while scrolling down past the hero; bring it back on any scroll up. */
function useHideOnScroll(disabled: boolean) {
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last.current;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > window.innerHeight * 0.6);
        last.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return hidden && !disabled;
}

// ─── Menu button ──────────────────────────────────────────────────────────────

function MenuButton({
  open,
  onClick,
  controls,
  buttonRef,
}: {
  open: boolean;
  onClick: () => void;
  controls: string;
  buttonRef: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls={controls}
      className="group inline-flex items-center gap-3 h-10 pl-3 pr-3.5 rounded-lg text-sm text-on-surface hover:bg-white/6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
    >
      <span className="relative block w-4 h-2.5" aria-hidden>
        <span
          className={cn(
            "absolute left-0 right-0 h-px bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "top-1/2 rotate-45" : "top-0",
          )}
        />
        <span
          className={cn(
            "absolute left-0 right-0 h-px bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "top-1/2 -rotate-45" : "bottom-0",
          )}
        />
      </span>
      <span className="w-10 text-left">{open ? "Close" : "Menu"}</span>
    </button>
  );
}

// ─── Full-page menu ───────────────────────────────────────────────────────────

function MenuOverlay({
  id,
  state,
  onNavigate,
  onSearch,
  firstLinkRef,
}: {
  id: string;
  state: "open" | "closing";
  onNavigate: () => void;
  onSearch: () => void;
  firstLinkRef: React.RefObject<HTMLAnchorElement | null>;
}) {
  const [activeId, setActiveId] = useState("packages");
  const [preview, setPreview] = useState<{ image: string; caption: string } | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null); // phone accordion
  const active = SECTIONS.find((s) => s.id === activeId)!;
  const shown = preview ?? { image: active.image, caption: active.blurb };

  const activate = (s: Section) => {
    setActiveId(s.id);
    setPreview(null);
  };

  return (
    <div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      data-state={state}
      className="menu-overlay fixed inset-0 z-40 bg-background overflow-y-auto"
    >
      {/* The route hairline the menu opens from */}
      <div aria-hidden className="menu-line fixed left-0 right-0 top-1/2 h-px bg-primary z-10" />

      <div className="menu-inner min-h-full max-w-[1440px] mx-auto px-6 md:px-8 lg:px-12 pt-24 md:pt-28 pb-10 flex flex-col">
        <button
          type="button"
          onClick={onSearch}
          className="menu-item group mb-8 md:mb-10 flex items-center gap-3 h-12 px-4 rounded-xl border border-on-surface/10 bg-surface-container-low text-left text-on-surface-variant hover:text-on-surface hover:border-on-surface/25 transition-colors"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <RiSearchLine className="size-[18px] text-outline" aria-hidden />
          <span className="flex-1 text-[15px]">Search trips, places, wildlife</span>
          <kbd className="hidden md:inline font-mono text-xs text-outline border border-on-surface/12 rounded-md px-1.5 py-0.5">
            {SHORTCUT}
          </kbd>
        </button>
        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_1fr] lg:grid-cols-[1.1fr_1fr_0.9fr] gap-10 lg:gap-12 flex-1">
          {/* Primary links */}
          <nav aria-label="Primary">
            <ol className="flex flex-col">
              {SECTIONS.map((s, i) => {
                const isActive = s.id === activeId;
                const hasItems = !!s.items;
                const isExpanded = expanded === s.id;
                return (
                  <li
                    key={s.id}
                    className="menu-item border-b border-on-surface/8 first:border-t"
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <div className="flex items-center">
                      <Link
                        ref={i === 0 ? firstLinkRef : undefined}
                        to={s.href}
                        onClick={onNavigate}
                        onMouseEnter={() => activate(s)}
                        onFocus={() => activate(s)}
                        className={cn(
                          "group flex-1 flex items-baseline gap-4 py-4 md:py-5 font-headline text-[2.5rem] md:text-5xl lg:text-6xl leading-none tracking-[-0.02em] transition-colors duration-300 outline-none",
                          isActive ? "text-on-surface" : "text-on-surface md:text-on-surface/40 hover:text-on-surface focus-visible:text-on-surface",
                        )}
                      >
                        <span className="font-mono text-xs text-outline tabular-nums w-6 shrink-0 translate-y-[-0.35em]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{s.label}</span>
                        <span
                          aria-hidden
                          className={cn(
                            "ml-auto hidden md:block size-2 rounded-full bg-primary transition-[opacity,transform] duration-300",
                            isActive ? "opacity-100 scale-100" : "opacity-0 scale-50",
                          )}
                        />
                      </Link>
                      {hasItems && (
                        <button
                          type="button"
                          onClick={() => setExpanded(isExpanded ? null : s.id)}
                          aria-expanded={isExpanded}
                          aria-label={`Show ${s.label.toLowerCase()}`}
                          className="md:hidden size-11 grid place-items-center rounded-lg text-on-surface-variant hover:bg-white/6"
                        >
                          <span className="relative block size-3" aria-hidden>
                            <span className="absolute left-0 right-0 top-1/2 h-px bg-current" />
                            <span
                              className={cn(
                                "absolute top-0 bottom-0 left-1/2 w-px bg-current transition-transform duration-300",
                                isExpanded && "scale-y-0",
                              )}
                            />
                          </span>
                        </button>
                      )}
                    </div>

                    {/* Phone: sub-items fold out under their section */}
                    {hasItems && (
                      <div
                        className={cn(
                          "md:hidden grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                        )}
                      >
                        <ul className="overflow-hidden">
                          {s.items!.map((item) => (
                            <li key={item.href}>
                              <Link
                                to={item.href}
                                onClick={onNavigate}
                                tabIndex={isExpanded ? 0 : -1}
                                className="flex items-baseline justify-between gap-4 py-2.5 pl-10 text-[15px] text-on-surface-variant hover:text-on-surface"
                              >
                                <span>{item.label}</span>
                                <span className="font-mono text-xs text-outline shrink-0">{item.meta}</span>
                              </Link>
                            </li>
                          ))}
                          <li className="h-3" />
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Secondary: the active section's places or trips */}
          <div className="hidden md:flex flex-col menu-item" style={{ "--i": 2 } as React.CSSProperties}>
            <p className="font-mono text-xs text-outline mb-4">{active.blurb}</p>
            {active.items ? (
              <ul key={active.id} className="menu-swap flex flex-col">
                {active.items.map((item, i) => (
                  <li key={item.href} style={{ "--j": i } as React.CSSProperties} className="menu-swap-item">
                    <Link
                      to={item.href}
                      onClick={onNavigate}
                      onMouseEnter={() => setPreview({ image: item.image, caption: item.meta })}
                      onFocus={() => setPreview({ image: item.image, caption: item.meta })}
                      onMouseLeave={() => setPreview(null)}
                      className="group flex items-baseline justify-between gap-4 py-3 border-b border-on-surface/8 text-on-surface-variant hover:text-on-surface focus-visible:text-on-surface outline-none transition-colors"
                    >
                      <span className="text-[17px]">{item.label}</span>
                      <span className="font-mono text-xs text-outline shrink-0 group-hover:text-primary transition-colors">
                        {item.meta}
                      </span>
                    </Link>
                  </li>
                ))}
                <li className="menu-swap-item pt-4" style={{ "--j": active.items.length } as React.CSSProperties}>
                  <Link
                    to={active.href}
                    onClick={onNavigate}
                    className="inline-flex items-center gap-1.5 text-sm text-on-surface hover:text-primary transition-colors"
                  >
                    All {active.label.toLowerCase()}
                    <RiArrowRightLine className="size-4" />
                  </Link>
                </li>
              </ul>
            ) : (
              <div key={active.id} className="menu-swap">
                <p className="menu-swap-item font-headline text-2xl leading-snug text-on-surface max-w-sm">
                  {active.blurb}
                </p>
                <Link
                  to={active.href}
                  onClick={onNavigate}
                  className="menu-swap-item mt-5 inline-flex items-center gap-1.5 text-sm text-on-surface hover:text-primary transition-colors"
                  style={{ "--j": 1 } as React.CSSProperties}
                >
                  Open {active.label.toLowerCase()}
                  <RiArrowRightLine className="size-4" />
                </Link>
              </div>
            )}
          </div>

          {/* Preview: crossfades to whatever is under the cursor */}
          <figure className="hidden lg:block menu-item" style={{ "--i": 3 } as React.CSSProperties}>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-surface-container">
              <img
                key={shown.image}
                src={shown.image}
                alt=""
                className="menu-preview absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <figcaption key={shown.caption} className="menu-preview mt-3 font-mono text-xs text-outline">
              {shown.caption}
            </figcaption>
          </figure>
        </div>

        {/* Footer strip */}
        <div
          className="menu-item mt-12 pt-6 border-t border-on-surface/8 flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
          style={{ "--i": 5 } as React.CSSProperties}
        >
          <p className="font-mono text-xs text-outline">6°10′S 39°12′E · Stone Town, Zanzibar</p>
          <div className="md:ml-auto flex flex-col sm:flex-row gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg border border-on-surface/15 text-sm text-on-surface hover:bg-surface-container transition-colors"
            >
              <RiWhatsappLine className="size-4" />
              WhatsApp
            </a>
            <Link
              to="/contact"
              onClick={onNavigate}
              className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-primary text-on-primary hover:bg-primary-fixed text-sm font-medium transition-colors"
            >
              Plan my trip
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

const CLOSE_MS = 450;

export default function Navbar() {
  const [state, setState] = useState<"closed" | "open" | "closing">("closed");
  const open = state === "open";
  const hidden = useHideOnScroll(state !== "closed");
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const { pathname } = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

  const openSearch = useCallback(() => {
    setState("closed");
    setSearchOpen(true);
  }, []);

  // ⌘K / Ctrl+K anywhere, or "/" when not typing, opens search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input, textarea, select, [contenteditable]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSearch]);

  const close = useCallback((returnFocus = true) => {
    setState((s) => (s === "open" ? "closing" : s));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      setState("closed");
      if (returnFocus) buttonRef.current?.focus();
    }, reduce ? 0 : CLOSE_MS);
  }, []);

  const toggle = () => (open ? close() : setState("open"));

  // Close when the route changes (a link was followed).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setState("closed");
  }

  // While open: lock scroll, make the page inert, Esc closes, focus the first link.
  useEffect(() => {
    if (state === "closed") return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const page = Array.from(document.querySelectorAll<HTMLElement>("main, footer"));
    page.forEach((el) => el.setAttribute("inert", ""));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    if (state === "open") window.setTimeout(() => firstLinkRef.current?.focus({ preventScroll: true }), 350);
    return () => {
      html.style.overflow = prev;
      page.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
    };
  }, [state, close]);

  return (
    <>
      <div className="fixed top-4 inset-x-0 z-50 max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        <nav
          data-hidden={hidden}
          className={cn(
            "nav-shell flex items-center h-14 pl-4 pr-2 gap-1 rounded-2xl border transition-colors duration-300",
            state === "closed"
              ? "bg-surface/85 backdrop-blur-md border-on-surface/8"
              : "bg-transparent border-transparent",
          )}
          aria-label="Main navigation"
        >
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-medium text-on-surface font-headline pr-2 shrink-0"
          >
            <span aria-hidden className="size-2 rounded-full bg-primary" />
            ZanziRocks
          </Link>

          <div className="flex-1" />

          <button
            type="button"
            onClick={openSearch}
            aria-label="Search"
            className={cn(
              "inline-flex items-center gap-2 h-10 px-3 rounded-lg text-sm text-on-surface-variant hover:text-on-surface hover:bg-white/6 transition-[color,background-color,opacity] duration-300 mr-1",
              state !== "closed" && "opacity-0 pointer-events-none",
            )}
            tabIndex={state !== "closed" ? -1 : 0}
          >
            <RiSearchLine className="size-[18px]" aria-hidden />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden lg:inline font-mono text-xs text-outline border border-on-surface/12 rounded-md px-1.5 py-0.5">
              {SHORTCUT}
            </kbd>
          </button>

          <Link
            to="/contact"
            className={cn(
              "hidden sm:inline-flex items-center h-10 px-4 rounded-lg bg-primary text-on-primary hover:bg-primary-fixed text-sm font-medium transition-[opacity,background-color] duration-300 mr-1",
              state !== "closed" && "opacity-0 pointer-events-none",
            )}
            tabIndex={state !== "closed" ? -1 : 0}
          >
            Book now
          </Link>
          <MenuButton open={open} onClick={toggle} controls={menuId} buttonRef={buttonRef} />
        </nav>
      </div>

      {state !== "closed" && (
        <MenuOverlay
          id={menuId}
          state={state}
          onNavigate={() => close(false)}
          onSearch={openSearch}
          firstLinkRef={firstLinkRef}
        />
      )}

      {searchOpen && <SearchDialog key={pathname} onClose={() => setSearchOpen(false)} />}
    </>
  );
}

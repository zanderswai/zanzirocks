import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { RiExternalLinkLine } from "@remixicon/react";
import { cn } from "@/lib/utils";

type Review = {
  id: string;
  name: string;
  country: string;
  initials: string;
  package: string;
  rating: number;
  preview: string;
  quote: string;
  date: string;
  image: string;
};

const reviews: Review[] = [
  {
    id: "sarah",
    name: "Sarah M.",
    country: "United Kingdom",
    initials: "SM",
    package: "Serengeti & Ngorongoro Safari",
    rating: 5,
    preview: "I forgot to check my phone for three whole days...",
    quote:
      "I'd been to Africa three times before. This was the first time I forgot to check my phone for three whole days. Our guide read the land like a story — every track, every rustle meant something.",
    date: "March 2026",
    image:
      "https://images.unsplash.com/photo-1721840432289-d0041522103d?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: "james",
    name: "James K.",
    country: "United States",
    initials: "JK",
    package: "Nyerere Fly-In Safari",
    rating: 5,
    preview: "Something enormous was moving just outside my tent...",
    quote:
      "I woke up at 5am not because of an alarm — but because something enormous was moving just outside my tent. That sound. That morning. That's the ZanziRocks difference.",
    date: "February 2026",
    image:
      "https://images.unsplash.com/photo-1695367255234-2cb7fbc6425b?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: "anna",
    name: "Anna L.",
    country: "Germany",
    initials: "AL",
    package: "Mafia Island Whale Shark Day Trip",
    rating: 5,
    preview: "The whale shark was the length of a school bus...",
    quote:
      "The whale shark was the length of a school bus and I was in the water alongside it. I've dived across three oceans. Nothing has come close to that moment.",
    date: "January 2026",
    image:
      "https://plus.unsplash.com/premium_photo-1670349272577-58ee4aad079b?q=80&w=2574&auto=format&fit=crop",
  },
  {
    id: "jameson",
    name: "Jameson T.",
    country: "Forbes Travel",
    initials: "JT",
    package: "Grand Safari & Zanzibar Town",
    rating: 5,
    preview: "An unparalleled standard of service...",
    quote:
      "An unparalleled standard of service. ZanziRocks doesn't just show you Tanzania; they let you feel it. Every detail was considered, every moment curated — and yet nothing felt staged.",
    date: "April 2026",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2668&auto=format&fit=crop",
  },
  {
    id: "marcus",
    name: "Marcus T.",
    country: "Canada",
    initials: "MT",
    package: "4-Day Northern Circuit Safari",
    rating: 5,
    preview: "Reaching the crater rim at sunrise with lions in the distance...",
    quote:
      "Reaching the crater rim at sunrise, with a sea of mist below and lions in the distance — that image will never leave me. Incredible guides, flawless logistics, and a depth of knowledge that made every hour richer.",
    date: "December 2025",
    image:
      "https://images.unsplash.com/photo-1565639828644-ff8e088ebfa8?q=80&w=2574&auto=format&fit=crop",
  },
];

// ─── Section ──────────────────────────────────────────────────────────────────

export default function TrustSection() {
  const [activeId, setActiveId] = useState<string>(reviews[0].id);
  const active = reviews.find((r) => r.id === activeId) ?? reviews[0];

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
      <section
        className="my-20 md:my-28 rounded-2xl overflow-hidden border border-on-surface/8 bg-surface-container-low"
        aria-label="Guest reviews"
      >
        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] min-h-[480px]">
          {/* ── Left: list ── */}
          <div className="flex flex-col border-b md:border-b-0 md:border-r border-on-surface/8">
            {/* Header */}
            <div className="px-6 md:px-8 pt-8 pb-6 border-b border-on-surface/8">
              <p className="font-mono text-xs text-outline mb-3">
                <span className="text-[#00b67a]">Trustpilot</span> · rated
                excellent
              </p>

              <h2 className="font-headline text-3xl md:text-4xl text-on-surface leading-tight tracking-[-0.02em] mb-3">
                What our guests <span className="italic text-primary">say</span>
              </h2>

              {/* Rating summary */}
              <p className="font-mono text-sm text-on-surface-variant tabular-nums">
                4.9 average · 500+ trips
              </p>
            </div>

            {/* Scrollable review list */}
            <div
              className="flex flex-col overflow-y-auto max-h-[320px] md:max-h-none md:flex-1 divide-y divide-on-surface/8"
              role="listbox"
              aria-label="Select a review to read"
            >
              {reviews.map((review) => {
                const isActive = review.id === activeId;
                return (
                  <button
                    key={review.id}
                    role="option"
                    aria-selected={isActive}
                    onClick={() => setActiveId(review.id)}
                    className={cn(
                      "group w-full text-left px-6 md:px-8 py-4 flex flex-col gap-1 transition-colors duration-200 cursor-pointer",
                      isActive
                        ? "bg-surface-container border-l-2 border-l-primary"
                        : "hover:bg-surface-container border-l-2 border-l-transparent",
                    )}
                  >
                    {/* Name + rating */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm text-on-surface truncate">
                        {review.name}
                      </span>
                      <span className="font-mono text-xs text-outline tabular-nums">
                        {review.rating}.0
                      </span>
                    </div>
                    <span className="font-mono text-xs text-outline truncate">
                      {review.package}
                    </span>
                    {/* Preview text */}
                    <p className="mt-1 text-sm text-on-surface-variant leading-relaxed truncate">
                      &ldquo;{review.preview}&rdquo;
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Trustpilot link */}
            <div className="px-6 md:px-8 py-4 border-t border-on-surface/8 mt-auto">
              <a
                href="https://www.trustpilot.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-on-surface transition-colors"
              >
                View all on Trustpilot
                <RiExternalLinkLine className="size-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* ── Right: review preview ── */}
          <div className="relative overflow-hidden min-h-[360px] md:min-h-0">
            {/* Background image */}
            <img
              key={active.id}
              alt=""
              src={active.image}
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
            />

            {/* Gradient stack */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

            {/* Content */}
            <div className="relative h-full flex flex-col justify-end p-8 md:p-10 gap-5">
              {/* Quote */}
              <blockquote
                key={active.id}
                className="font-headline text-2xl md:text-3xl text-white leading-snug max-w-lg animate-in fade-in duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                {active.quote}
              </blockquote>

              <Separator className="bg-white/10 w-16" />

              {/* Reviewer */}
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  <Avatar className="size-9 border border-white/20">
                    <AvatarFallback className="bg-white/10 text-white text-xs">
                      {active.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm text-white">{active.name}</span>
                    <span className="font-label text-xs text-white/50">
                      {active.country} · {active.date}
                    </span>
                  </div>
                </div>

                <span className="font-mono text-xs text-white/60">
                  {active.package}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

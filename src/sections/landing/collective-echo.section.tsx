import { useState, useEffect } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import { cn } from "@/lib/utils";

const reviews = [
  {
    id: "sarah",
    name: "Sarah M.",
    country: "UK",
    package: "Serengeti & Ngorongoro Safari",
    quote:
      "I'd been to Africa three times before. This was the first time I forgot to check my phone for three whole days. Our guide read the land like a story — every track, every rustle meant something.",
    stars: 5,
    initials: "SM",
  },
  {
    id: "james",
    name: "James K.",
    country: "USA",
    package: "Nyerere Fly-In Safari",
    quote:
      "I woke up at 5am not because of an alarm — but because something enormous was moving just outside my tent. That sound. That morning. That's the ZanziRocks difference.",
    stars: 5,
    initials: "JK",
  },
  {
    id: "anna",
    name: "Anna L.",
    country: "Germany",
    package: "Mafia Island Whale Shark Day Trip",
    quote:
      "The whale shark was the length of a school bus and I was in the water alongside it. I've dived across three oceans. Nothing has come close to that moment.",
    stars: 5,
    initials: "AL",
  },
  {
    id: "marcus",
    name: "Marcus T.",
    country: "Canada",
    package: "4-Day Northern Circuit Safari",
    quote:
      "Reaching the crater rim at sunrise, with a sea of mist below and lions in the distance — that image will never leave me. Incredible guides, every single day.",
    stars: 5,
    initials: "MT",
  },
] as const;

// ─── Dot ──────────────────────────────────────────────────────────────────────

function Dot({
  active,
  index,
  onClick,
}: {
  active: boolean;
  index: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={`Go to review ${index + 1}`}
      className={cn(
        "h-1.5 rounded-full bg-on-surface/20 hover:bg-on-surface/40 transition-colors duration-200",
        active ? "w-6 bg-on-surface hover:bg-on-surface" : "w-1.5",
      )}
    />
  );
}

// ─── Review card ──────────────────────────────────────────────────────────────

type Review = (typeof reviews)[number];

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="h-full flex flex-col rounded-2xl bg-surface-container-low border border-on-surface/8 p-6 md:p-8">
      <p className="font-mono text-xs text-outline">
        <span className="text-on-surface-variant">{review.stars}.0/5</span> ·{" "}
        {review.package}
      </p>
      <blockquote className="mt-5 font-headline text-xl md:text-[22px] text-on-surface leading-snug">
        &ldquo;{review.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-auto pt-6 flex items-center gap-3">
        <Avatar className="size-8 shrink-0">
          <AvatarFallback className="bg-surface-container-high text-on-surface-variant text-xs">
            {review.initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col min-w-0">
          <span className="text-sm text-on-surface truncate">
            {review.name}
          </span>
          <span className="text-xs text-outline">{review.country}</span>
        </div>
      </figcaption>
    </figure>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function CollectiveEchoSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const count = reviews.length;

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <section className="py-20 md:py-28" aria-label="Guest reviews">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Heading */}
        <div className="mb-10 md:mb-12 max-w-2xl">
          <p className="font-mono text-xs text-outline mb-3">500+ trips run</p>
          <h2 className="font-headline leading-tight tracking-[-0.02em] text-4xl md:text-5xl">
            You don't have to take{" "}
            <span className="italic text-primary">our word for it</span>
          </h2>
          <p className="mt-4 text-base text-on-surface-variant">
            Over 500 travellers have gone from beach to bush with us. Here is
            what a few of them wrote afterwards.
          </p>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        {/* Carousel */}
        <Carousel
          setApi={setApi}
          opts={{ loop: true, align: "start" }}
          aria-label="Guest review carousel"
          aria-roledescription="carousel"
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {reviews.map((review, i) => (
              <CarouselItem
                key={review.id}
                className="pl-4 basis-full sm:basis-[85%] md:basis-1/2 lg:basis-1/3"
                aria-label={`Review ${i + 1} of ${count} by ${review.name}`}
                aria-roledescription="slide"
              >
                <ReviewCard review={review} />
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8 px-1">
            {/* Dot indicators */}
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Review slides"
            >
              {reviews.map((_, i) => (
                <Dot
                  key={i}
                  index={i}
                  active={i === current}
                  onClick={() => api?.scrollTo(i)}
                />
              ))}
            </div>

            {/* Prev / Next */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => api?.scrollPrev()}
                className="rounded-lg border-on-surface/12 bg-transparent hover:bg-surface-container transition-colors"
                aria-label="Previous review"
              >
                <RiArrowLeftLine aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => api?.scrollNext()}
                className="rounded-lg border-on-surface/12 bg-transparent hover:bg-surface-container transition-colors"
                aria-label="Next review"
              >
                <RiArrowRightLine aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  );
}

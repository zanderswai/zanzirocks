const postcards = [
  {
    id: "stonetown",
    location: "Stone Town",
    quote: "Clove smoke and carved doors in the Stone Town lanes.",
    image:
      "https://images.unsplash.com/photo-1644968519459-884c0c8b47d4?q=80&w=2671&auto=format&fit=crop",
    rotate: "-2deg",
    offset: false,
  },
  {
    id: "serengeti",
    location: "Serengeti",
    quote: "Grass to the horizon, and the herds moving through it.",
    image:
      "https://images.unsplash.com/photo-1721840432289-d0041522103d?q=80&w=2670&auto=format&fit=crop",
    rotate: "3deg",
    offset: true,
  },
  {
    id: "coral",
    location: "Mnemba reef",
    quote: "Low tide on the reef, an hour from the beach.",
    image:
      "https://plus.unsplash.com/premium_photo-1670349272577-58ee4aad079b?q=80&w=2574&auto=format&fit=crop",
    rotate: "-1deg",
    offset: false,
  },
  {
    id: "camp",
    location: "Tented camp",
    quote: "Lanterns on at the tented camp after the evening drive.",
    image:
      "https://images.unsplash.com/photo-1527871899604-f1425bcce779?q=80&w=2670&auto=format&fit=crop",
    rotate: "2deg",
    offset: true,
  },
] as const;

export default function PostcardsSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mb-10 md:mb-12 max-w-2xl">
        <h2 className="font-headline leading-tight tracking-[-0.02em] text-4xl md:text-5xl">
          Sightseeing{" "}
<span className="italic text-primary">postcards</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {postcards.map(({ id, location, quote, image, rotate, offset }) => (
          <div
            key={id}
            className={offset ? "md:pt-8" : ""}
          >
            <div
              className="bg-[#f4efe6] p-3 pb-5 rounded-sm shadow-md shadow-black/30"
              style={{ rotate }}
            >
              <div className="overflow-hidden aspect-[3/4] mb-4 bg-[#e4ddd0]">
                <img
                  alt={location}
                  className="w-full h-full object-cover postcard-filter"
                  loading="lazy"
                  src={image}
                />
              </div>
              <p className="font-headline text-[#2b2620] text-base md:text-lg leading-snug px-1">
                {quote}
              </p>
              <div className="mt-3 border-t border-black/10 pt-2 font-mono text-[#6b6355] text-xs px-1">
                {location}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

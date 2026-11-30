import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { RiWhatsappLine } from "@remixicon/react";

const columns = [
  {
    title: "Trips",
    links: [
      { label: "Grand Safari & Zanzibar", href: "/packages/grand-safari-zanzibar-6-days" },
      { label: "Serengeti & Ngorongoro", href: "/packages/serengeti-ngorongoro-safari-3-days" },
      { label: "Nyerere fly-in safari", href: "/packages/nyerere-fly-in-safari-3-days" },
      { label: "Mafia whale sharks", href: "/packages/mafia-island-whale-shark-adventure-day-trip" },
      { label: "All packages", href: "/packages" },
    ],
  },
  {
    title: "Places",
    links: [
      { label: "Zanzibar", href: "/destinations/zanzibar" },
      { label: "Serengeti", href: "/destinations/serengeti" },
      { label: "Ngorongoro", href: "/destinations/ngorongoro" },
      { label: "Tarangire", href: "/destinations/tarangire" },
      { label: "Nyerere", href: "/destinations/nyerere" },
      { label: "Lake Manyara", href: "/destinations/lake-manyara" },
      { label: "Mafia Island", href: "/destinations/mafia" },
    ],
  },
  {
    title: "ZanziRocks",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
] as const;

const socials = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "TripAdvisor", href: "#" },
] as const;

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full border-t border-on-surface/8">
      {/* CTA strip */}
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-12 md:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-on-surface/8">
        <div className="max-w-xl">
          <h2 className="font-headline text-3xl md:text-4xl text-on-surface leading-tight tracking-[-0.02em]">
            Tell us when you'll be here
          </h2>
          <p className="mt-3 text-[15px] text-on-surface-variant leading-relaxed">
            The calving season and the whale sharks both keep to a calendar. Send your dates and
            we'll match a trip to them.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Button
            asChild
            className="h-11 px-5 rounded-lg bg-primary text-on-primary hover:bg-primary-fixed text-sm font-medium transition-colors"
          >
            <Link to="/contact">Plan my trip</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 px-5 rounded-lg border-on-surface/15 bg-transparent text-on-surface hover:bg-surface-container text-sm font-medium transition-colors"
          >
            <a href="https://wa.me/+255750908776" target="_blank" rel="noopener noreferrer">
              <RiWhatsappLine className="size-4" />
              WhatsApp
            </a>
          </Button>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xl font-medium text-on-surface font-headline"
            >
              <span aria-hidden className="size-2 rounded-full bg-primary" />
              ZanziRocks
            </Link>
            <p className="mt-3 text-sm text-outline leading-relaxed max-w-xs">
              Wonderful Zanzibar Tours &amp; Safaris
              <br />
              Stone Town, Zanzibar, Tanzania
            </p>
            <p className="mt-3 font-mono text-xs text-outline">6°10′S 39°12′E</p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-2">
              <h3 className="text-sm text-on-surface mb-1">{col.title}</h3>
              {col.links.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-on-surface/8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {socials.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-[13px] text-on-surface-variant hover:text-on-surface transition-colors"
              >
                {label}
              </a>
            ))}
            <a href="#" className="text-[13px] text-on-surface-variant hover:text-on-surface transition-colors">
              Privacy policy
            </a>
          </div>
          <p className="text-xs text-outline">
            © 2026 ZanziRocks · Site by{" "}
            <a
              href="https://underscor.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Underscor
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

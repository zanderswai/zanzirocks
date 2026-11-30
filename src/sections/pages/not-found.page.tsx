import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { RiArrowLeftLine, RiWhatsappLine } from "@remixicon/react";

export default function NotFoundPage() {
  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background */}
      <img
        alt=""
        src="/images/404.JPG"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-xl">
        <p className="font-mono text-xs text-outline mb-4">404 · page not found</p>

        <h1 className="font-headline text-white mb-4 text-[2.5rem] md:text-6xl lg:text-7xl leading-[1.05] tracking-[-0.02em]">
Lost <br />
          <span className="italic text-primary">in the wild.</span>
</h1>

        <p className="text-on-surface-variant text-sm md:text-base font-normal leading-relaxed mb-10 max-w-sm">
          The link may be old or the page may still be in progress. The trips
          and places are all a click away from home.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            asChild
            className="bg-primary text-on-primary hover:bg-primary-fixed font-medium text-sm px-5 shadow-lg transition-transform h-11 rounded-lg"
          >
            <Link to="/">
              <RiArrowLeftLine data-icon="inline-start" />
              Back to home
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-white/20 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:text-white font-medium text-sm px-5 gap-2 h-11 rounded-lg"
          >
            <a
              href="https://wa.me/+255750908776"
              target="_blank"
              rel="noopener noreferrer"
            >
              <RiWhatsappLine data-icon="inline-start" />
              WhatsApp us
            </a>
          </Button>
        </div>
      </div>

      {/* Bottom coordinate strip */}
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-label text-xs text-white/25 select-none whitespace-nowrap">
        ZanziRocks · Stone Town, Zanzibar, Tanzania
      </p>
    </div>
  );
}

import { Fragment } from "react";
import type React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import HeroVideo from "@/components/hero-video";
import { RiArrowRightLine, RiWhatsappLine } from "@remixicon/react";

/**
 * Splits a phrase into words that each rise out of their own line mask, one
 * after another. The words stay real text, so the heading reads normally.
 */
function Words({ text, start }: { text: string; start: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="word">
            <span className="word-in" style={{ "--w": start + i } as React.CSSProperties}>
              {w}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </>
  );
}

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[640px] h-svh overflow-hidden">
      <div className="hero-open absolute inset-0">
      <HeroVideo
        src="/video/hero"
        poster="/video/hero-poster.jpg"
        alt="A catamaran sailing past a sandbank in the Zanzibar channel"
        className="absolute inset-0 overflow-hidden"
        mediaClassName="object-[38%_50%] md:object-center md:w-[130%] md:max-w-none"
      />
      </div>
      {/* The route hairline that opens into the shot */}
      <div
        aria-hidden
        className="hero-line pointer-events-none absolute left-0 right-0 top-1/2 h-px bg-primary"
      />
      {/* Darken where the copy sits: the bottom on phones, the left side on wider screens,
          so the boat on the right stays bright */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent md:via-background/10" />
      <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-background/85 via-background/35 to-transparent" />

      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 md:px-8 lg:px-12 flex flex-col justify-end pb-16 md:pb-24">
        <p className="rise font-mono text-xs text-on-surface/70 mb-4" style={{ "--d": "0.8s" } as React.CSSProperties}>
          6°10′S 39°12′E · Stone Town, Zanzibar
        </p>
        <h1 className="font-headline font-normal text-white leading-[1.08] md:leading-[1.04] tracking-[-0.02em] md:tracking-[-0.03em] max-w-[48rem] text-[2.5rem] md:text-6xl lg:text-7xl">
          <Words text="Safaris and island days" start={0} />{" "}
          <span className="hero-highlight italic text-primary">
            <Words text="across Tanzania" start={4} />
          </span>
        </h1>
        <p style={{ "--d": "1.45s" } as React.CSSProperties} className="rise mt-6 max-w-[32rem] text-base md:text-lg text-on-surface/80 leading-relaxed">
          Fixed-price trips run from Stone Town: the Serengeti, Ngorongoro, Tarangire and
          Nyerere, then the beaches and reefs of Zanzibar and Mafia. Day trips from $550, six-day
          journeys from $2,555.
        </p>
        <div style={{ "--d": "1.58s" } as React.CSSProperties} className="rise mt-8 flex flex-col sm:flex-row gap-3">
          <Button
            asChild
            className="h-11 px-5 rounded-lg bg-primary text-on-primary hover:bg-primary-fixed text-sm font-medium transition-colors"
          >
            <Link to="/packages">
              Browse packages
              <RiArrowRightLine className="size-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="h-11 px-5 rounded-lg text-on-surface hover:bg-white/10 border border-white/15 text-sm font-medium transition-colors"
          >
            <a href="https://wa.me/+255750908776" target="_blank" rel="noreferrer">
              <RiWhatsappLine className="size-4" />
              Plan on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

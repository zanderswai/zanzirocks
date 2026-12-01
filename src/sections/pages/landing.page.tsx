import {
  HeroSection,
  PackagesSection,
  PillarsSection,
  CurationsSection,
  CollectiveEchoSection,
  GeographySection,
  PostcardsSection,
  TrustSection,
} from "@/sections/landing";

export default function LandingPage(): any {
  return (
    <main>
      <HeroSection />

      {/* Text-led sections sit in the standard column; the carousels, map and
          reviews panel use the wide container, with their headings kept on the
          standard column so the left edge stays consistent. */}
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <PackagesSection />
      </div>
      <PillarsSection />
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <CurationsSection />
      </div>
      <CollectiveEchoSection />
      <GeographySection />
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <PostcardsSection />
      </div>
      <TrustSection />
    </main>
  );
}

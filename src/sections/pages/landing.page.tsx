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

      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <PackagesSection />
        <PillarsSection />
        <CurationsSection />
        <CollectiveEchoSection />
        <GeographySection />
        <PostcardsSection />
        <TrustSection />
      </div>
    </main>
  );
}

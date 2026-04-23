import { AdPlaceholder } from "@/components/layout/ad-placeholder";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { Hero } from "@/components/marketing/hero";
import { StatStrip } from "@/components/marketing/stat-strip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatStrip />
      <FeatureGrid />
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <AdPlaceholder label="Reserved placement for future ad inventory without disrupting the core layout." />
      </section>
    </>
  );
}


import type { Metadata } from "next";

import CtaSection from "@/components/site/cta-section";
import PageHero from "@/components/site/page-hero";
import PropertiesExplorer from "@/components/site/properties-explorer";

export const metadata: Metadata = {
  title: "Properties",
  description:
    "Browse the Horizon Properties collection — villas, estates, penthouses and residences across Austin, Malibu, Miami, Los Angeles and Lake Tahoe.",
};

export default function PropertiesPage() {
  return (
    <>
      <PageHero
        eyebrow="The Collection"
        title="Properties"
        description="Every residence we represent, in one place. Filter by location, type, price and size — or save the ones you love and come back to them later."
      />

      <PropertiesExplorer />

      <CtaSection
        title="Looking for something not listed?"
        description="A third of our sales are private. Tell us what you're looking for and we'll open the register."
        href="/contact"
        label="Speak to an Advisor"
      />
    </>
  );
}

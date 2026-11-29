import type { Metadata } from "next";

import CtaSection from "@/components/site/cta-section";
import FeaturedCarousel from "@/components/site/featured-carousel";
import HomeAbout from "@/components/site/home/about";
import HomeHero from "@/components/site/home/hero";
import HomeServices from "@/components/site/home/services";
import HomeWhy from "@/components/site/home/why";
import { ActionLink } from "@/components/site/action";
import Reveal from "@/components/site/reveal";
import SectionHeading from "@/components/site/section-heading";
import TeamGrid from "@/components/site/team-grid";
import { agents, featuredProperties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Horizon Properties — Exceptional Homes & Investments",
  description:
    "Premium properties in prime locations. Browse a curated collection of luxury homes, private estates and investment properties represented by Horizon Properties.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <HomeAbout />

      <section id="featured" className="scroll-mt-24 bg-white py-24 lg:py-32">
        <div className="shell">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Featured"
              title="Featured Properties"
              description="A considered selection of homes currently represented by Horizon — each visited, photographed and priced by the advisor who knows it best."
            />
          </Reveal>
          <Reveal delay={120}>
            <FeaturedCarousel properties={featuredProperties} />
          </Reveal>
        </div>
      </section>

      <HomeServices />

      <HomeWhy />

      <section className="bg-white py-24 lg:py-32">
        <div className="shell">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Our Team"
                title="The people behind the practice."
                description="Four advisors, each with a defined specialism — and a direct line you can actually use."
              />
            </Reveal>
            <Reveal delay={90}>
              <ActionLink
                href="/team"
                variant="outlineDark"
                withArrow
                className="shrink-0"
              >
                Meet the Team
              </ActionLink>
            </Reveal>
          </div>

          <Reveal delay={140} className="mt-14">
            <TeamGrid agents={agents} />
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

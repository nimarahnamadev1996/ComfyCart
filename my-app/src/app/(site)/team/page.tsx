import type { Metadata } from "next";

import CtaSection from "@/components/site/cta-section";
import PageHero from "@/components/site/page-hero";
import Reveal from "@/components/site/reveal";
import SectionHeading from "@/components/site/section-heading";
import TeamGrid from "@/components/site/team-grid";
import { agents } from "@/data/properties";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the advisors at Horizon Properties — managing director, luxury property advisor, investment consultant and senior property specialist.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="The people behind the practice."
        description="Four advisors, each with a defined specialism and a direct line you can actually use. No call centre, no handovers."
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="shell">
          <TeamGrid agents={agents} />
        </div>
      </section>

      <section className="bg-navy py-24 text-white lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our Approach"
              tone="light"
              title="One advisor, start to finish."
              description="You will not be passed between departments. The person who shows you a property is the person who negotiates it, and the person who calls you on completion day."
            />
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <blockquote className="border-l border-gold/40 pl-8">
              <p className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-medium leading-[1.35] tracking-[-0.02em] text-white/90">
                “The best compliment we receive is a client who forgets we were
                involved — because the process felt effortless.”
              </p>
              <footer className="mt-6 text-[11px] uppercase tracking-[0.24em] text-gold">
                Daniel Morgan · Managing Director
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";

import { ActionLink } from "@/components/site/action";
import CtaSection from "@/components/site/cta-section";
import PageHero from "@/components/site/page-hero";
import Reveal from "@/components/site/reveal";
import SectionHeading from "@/components/site/section-heading";
import TeamGrid from "@/components/site/team-grid";
import { agents } from "@/data/properties";
import { aboutImages, whyHorizon } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Horizon Properties is a private real estate practice representing exceptional homes and investment properties across the United States since 2004.",
};

const values = [
  {
    number: "01",
    title: "Discretion",
    description:
      "A significant share of what we sell never appears online. We treat every conversation, and every client, with the same confidence.",
  },
  {
    number: "02",
    title: "Evidence",
    description:
      "Prices are set on comparable sales and current depth of demand — not on optimism. You will always see the working.",
  },
  {
    number: "03",
    title: "Craft",
    description:
      "Photography, film, floorplans and copy are produced in-house so a property is presented exactly as it deserves to be.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="More than just real estate."
        description="Horizon Properties was founded in 2004 to represent a small number of exceptional homes with the care of a private practice — a principle we have not changed since."
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] bg-navy/5">
              <Image
                src={aboutImages.main}
                alt="Interior of a contemporary home with warm timber and glazing"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <SectionHeading
              eyebrow="Our Story"
              title="Who we are"
              description="At Horizon Properties, we connect people with extraordinary homes and smart investments. Integrity, transparency, and client satisfaction are at the heart of everything we do."
            />
            <div className="mt-6 space-y-4 text-[15px] leading-[1.8] text-ink/60">
              <p>
                We began as a two-person practice in Austin, working almost
                entirely on word of mouth. Twenty years later the team is larger
                and the geography wider, but the working method is the same:
                fewer properties, more attention, and an advisor who is
                accountable from first viewing to handover.
              </p>
              <p>
                Today we advise private clients, families and family offices
                across the United States, with partner offices in Europe and the
                Gulf for cross-border purchases.
              </p>
            </div>
            <ActionLink href="/properties" variant="navy" withArrow className="mt-9">
              View the Collection
            </ActionLink>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="shell">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="How We Work"
              title="Three principles, held quietly."
              description="They are not slogans. They are the reasons clients return to us a decade later."
            />
          </Reveal>

          <div className="mt-14 grid gap-px overflow-hidden rounded-[24px] border border-navy/10 bg-navy/10 md:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <div className="h-full bg-white p-8 lg:p-10">
                  <span className="text-[11px] font-medium tracking-[0.22em] text-gold">
                    {value.number}
                  </span>
                  <h3 className="mt-5 font-display text-[21px] font-semibold tracking-[-0.02em] text-navy">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.75] text-ink/60">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-navy/10 pt-12 sm:grid-cols-4">
            {whyHorizon.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="font-display text-[2.4rem] font-semibold leading-none tracking-[-0.03em] text-navy">
                    {stat.value}
                  </span>
                  <span className="ml-1 font-display text-xl font-medium text-gold">
                    {stat.suffix}
                  </span>
                  <span className="mt-3 block text-[10.5px] uppercase leading-relaxed tracking-[0.18em] text-ink/45">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="shell">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Our Team"
                title="Advisors, not agents."
              />
            </Reveal>
            <Reveal delay={90}>
              <ActionLink href="/team" variant="outlineDark" withArrow>
                Full team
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

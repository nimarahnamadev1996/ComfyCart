import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import CtaSection from "@/components/site/cta-section";
import PageHero from "@/components/site/page-hero";
import Reveal from "@/components/site/reveal";
import { services } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Luxury home sales, property investment, marketing, advisory, valuation and relocation services from Horizon Properties.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Six disciplines. One team."
        description="From valuation and acquisition through to handover, every service is delivered in-house by advisors who work on a small number of properties at a time."
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="shell space-y-20 lg:space-y-28">
          {services.map((service, index) => (
            <Reveal key={service.id}>
              <article
                id={service.id}
                className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  className={cn(
                    "relative aspect-[4/3] overflow-hidden rounded-[26px] bg-navy/5 lg:col-span-6",
                    index % 2 === 1 && "lg:order-2",
                  )}
                >
                  <Image
                    src={service.image}
                    alt={`${service.title} at Horizon Properties`}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div
                  className={cn(
                    "lg:col-span-6",
                    index % 2 === 1 && "lg:order-1 lg:pl-6",
                  )}
                >
                  <span className="text-[11px] font-medium tracking-[0.24em] text-gold">
                    {service.number}
                  </span>
                  <h2 className="mt-4 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-navy">
                    {service.title}
                  </h2>
                  <p className="mt-4 max-w-lg text-[15px] leading-[1.8] text-ink/60">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.2em] text-navy transition-colors hover:text-gold"
                  >
                    Enquire about this service
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaSection
        title="Not sure which service you need?"
        description="Start with a conversation. We'll tell you honestly what's worth doing — and what isn't."
        href="/contact"
        label="Talk to an Advisor"
      />
    </>
  );
}

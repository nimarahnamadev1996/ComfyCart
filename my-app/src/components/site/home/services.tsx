import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ActionLink } from "@/components/site/action";
import Reveal from "@/components/site/reveal";
import SectionHeading from "@/components/site/section-heading";
import { services } from "@/data/site";

export default function HomeServices() {
  return (
    <section className="bg-ivory py-24 lg:py-32">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Services"
              title={
                <>
                  A practice built around the property, not the transaction.
                </>
              }
              description="Six disciplines, one team. From valuation to handover, every detail is handled in-house so nothing is lost between advisors."
            />
            <ActionLink
              href="/services"
              variant="outlineDark"
              withArrow
              className="mt-9"
            >
              All Services
            </ActionLink>
          </div>
        </Reveal>

        <div className="lg:col-span-8">
          <ul className="border-t border-navy/10">
            {services.map((service, index) => (
              <li key={service.id} className="border-b border-navy/10">
                <Reveal delay={index * 60}>
                  <Link
                    href={`/services#${service.id}`}
                    className="group flex items-center gap-5 py-6 sm:gap-7"
                  >
                    <span className="w-7 shrink-0 text-[11px] font-medium tracking-[0.18em] text-gold">
                      {service.number}
                    </span>

                    <span className="relative hidden size-16 shrink-0 overflow-hidden rounded-xl bg-navy/5 sm:block">
                      <Image
                        src={service.image}
                        alt=""
                        fill
                        loading="lazy"
                        sizes="64px"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[19px] font-semibold tracking-[-0.02em] text-navy transition-colors group-hover:text-gold">
                        {service.title}
                      </span>
                      <span className="mt-1.5 block max-w-lg text-[13.5px] leading-[1.65] text-ink/55">
                        {service.description}
                      </span>
                    </span>

                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 shrink-0 text-navy/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                    />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

import Reveal from "@/components/site/reveal";
import SectionHeading from "@/components/site/section-heading";
import { whyHorizon } from "@/data/site";

export default function HomeWhy() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 size-[30rem] rounded-full bg-gold/10 blur-[140px]"
      />

      <div className="shell relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            eyebrow="Why Horizon"
            tone="light"
            title="Quiet confidence, earned over two decades."
            description="We represent fewer properties than most agencies, on purpose. Every listing is prepared, photographed and negotiated by the advisor who knows it best."
          />

          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[24px]">
            <Image
              src={whyHorizon.image}
              alt="A modern residence framed by mature landscaping at golden hour"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-4">
          <div className="grid overflow-hidden border-l border-t border-white/10 sm:grid-cols-2">
            {whyHorizon.pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 70}>
                <div className="h-full border-b border-r border-white/10 p-7 lg:p-8">
                  <span className="text-[11px] font-medium tracking-[0.2em] text-gold">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-[19px] font-semibold tracking-[-0.02em] text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.7] text-white/55">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {whyHorizon.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="font-display text-[2.1rem] font-semibold leading-none tracking-[-0.03em] text-white">
                    {stat.value}
                  </span>
                  <span className="ml-0.5 font-display text-lg font-medium text-gold">
                    {stat.suffix}
                  </span>
                  <span className="mt-3 block text-[10.5px] uppercase leading-relaxed tracking-[0.18em] text-white/40">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

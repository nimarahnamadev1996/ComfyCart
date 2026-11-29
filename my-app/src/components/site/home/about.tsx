import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ActionLink } from "@/components/site/action";
import Reveal from "@/components/site/reveal";
import { aboutImages } from "@/data/site";

export default function HomeAbout() {
  return (
    <section className="bg-ivory py-24 lg:py-32">
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <span className="eyebrow">About Us</span>
          <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-navy text-balance">
            Who We Are
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-ink/65 sm:text-base">
            At Horizon Properties, we connect people with extraordinary homes
            and smart investments. Integrity, transparency, and client
            satisfaction are at the heart of everything we do.
          </p>
          <p className="mt-4 max-w-md text-[15px] leading-[1.8] text-ink/50">
            Founded in 2004 as a two-person practice in Austin, we now advise
            private clients across the United States — always on a small number
            of properties at a time.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-8">
            <ActionLink href="/about" variant="navy" withArrow>
              Learn More
            </ActionLink>
            <div className="flex items-center gap-3">
              <span className="font-display text-2xl font-semibold text-navy">
                20
              </span>
              <span className="text-[11px] uppercase leading-tight tracking-[0.18em] text-ink/45">
                Years of
                <br />
                quiet expertise
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={140} className="lg:col-span-7">
          <div className="relative">
            <div className="grid grid-cols-12 gap-4 sm:gap-5">
              <div className="relative col-span-7 aspect-[4/5] overflow-hidden rounded-[26px] bg-navy/5">
                <Image
                  src={aboutImages.main}
                  alt="Warm living room with floor-to-ceiling glazing"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 34vw, 58vw"
                  className="object-cover"
                />
              </div>

              <div className="col-span-5 flex flex-col justify-end gap-5">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[22px] border border-gold/25 bg-navy/5 p-0">
                  <Image
                    src={aboutImages.secondary}
                    alt="Detail of a contemporary staircase and timber panelling"
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 22vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-[11px] uppercase leading-relaxed tracking-[0.2em] text-ink/40">
                  Austin · Malibu
                  <br />
                  Miami · Tahoe
                </p>
              </div>
            </div>

            <Link
              href="/properties"
              aria-label="Browse the Horizon property collection"
              className="group absolute left-[54%] top-1/2 inline-flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-navy/85 text-white shadow-[0_18px_40px_-18px_rgba(10,17,40,0.7)] backdrop-blur transition-all duration-500 hover:scale-105 hover:border-gold hover:bg-navy sm:size-24"
            >
              <ArrowRight className="size-5 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

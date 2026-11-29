import Image from "next/image";

import { ActionLink } from "@/components/site/action";
import SearchBar from "@/components/site/search-bar";
import { heroImage } from "@/data/properties";

export default function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[94svh] flex-col justify-end overflow-hidden bg-navy">
      <div className="absolute inset-0 -z-10">
        <Image
          src={heroImage}
          alt="Contemporary glass villa with an infinity pool at dusk"
          fill
          priority
          sizes="100vw"
          className="animate-focus object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/45 to-navy/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(10,17,40,0.55)_100%)]" />
      </div>

      <div className="shell relative flex flex-1 flex-col items-center justify-center pb-14 pt-32 text-center sm:pt-36">
        <span
          className="animate-rise eyebrow text-gold-soft"
          style={{ animationDelay: "80ms" }}
        >
          Luxury real estate · Est. 2004
        </span>

        <h1
          className="animate-rise mt-6 max-w-4xl font-display text-[clamp(2.4rem,6.2vw,5.1rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white text-balance"
          style={{ animationDelay: "180ms" }}
        >
          Discover Exceptional
          <br className="hidden sm:block" /> Homes &amp; Investments
        </h1>

        <p
          className="animate-rise mt-7 max-w-xl text-[15px] leading-[1.75] text-white/70 sm:text-base"
          style={{ animationDelay: "300ms" }}
        >
          Premium properties in prime locations. Find your dream home or the
          perfect investment with confidence.
        </p>

        <div
          className="animate-rise mt-10 flex flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: "400ms" }}
        >
          <ActionLink href="/properties" variant="gold" withArrow>
            Browse Properties
          </ActionLink>
          <ActionLink href="#featured" variant="outlineLight">
            View Collection
          </ActionLink>
        </div>
      </div>

      <div className="shell relative pb-10 lg:pb-14">
        <div
          className="animate-rise"
          style={{ animationDelay: "520ms" }}
        >
          <SearchBar />
        </div>
      </div>
    </section>
  );
}

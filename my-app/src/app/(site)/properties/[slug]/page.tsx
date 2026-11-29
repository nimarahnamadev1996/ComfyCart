import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  Mail,
  MapPin,
  Maximize,
  Phone,
} from "lucide-react";

import { ActionLink } from "@/components/site/action";
import CtaSection from "@/components/site/cta-section";
import FavoriteButton from "@/components/site/favorite-button";
import MobileCtaBar from "@/components/site/mobile-cta-bar";
import PropertyCard from "@/components/site/property-card";
import PropertyGallery from "@/components/site/property-gallery";
import Reveal from "@/components/site/reveal";
import ViewingForm from "@/components/site/viewing-form";
import {
  getAgent,
  getProperty,
  properties,
  type Property,
} from "@/data/properties";
import { site } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const property = getProperty(slug);

  if (!property) return { title: "Property not found" };

  return {
    title: property.name,
    description: property.summary,
    openGraph: {
      title: `${property.name} — ${property.priceLabel}`,
      description: property.summary,
      images: [{ url: property.cover }],
    },
  };
}

function similarTo(property: Property) {
  return [...properties]
    .filter((item) => item.slug !== property.slug)
    .sort((a, b) => {
      const score = (item: Property) =>
        (item.city === property.city ? 2 : 0) +
        (item.type === property.type ? 1 : 0) +
        (item.featured ? 0.5 : 0);
      return score(b) - score(a);
    })
    .slice(0, 3);
}

export default async function PropertyDetailPage({ params }: Params) {
  const { slug } = await params;
  const property = getProperty(slug);

  if (!property) notFound();

  const agent = getAgent(property.agentId);
  const similar = similarTo(property);

  const specs = [
    { icon: BedDouble, label: "Bedrooms", value: property.beds },
    { icon: Bath, label: "Bathrooms", value: property.baths },
    {
      icon: Maximize,
      label: "Interior",
      value: `${property.area.toLocaleString("en-US")} sq ft`,
    },
    { icon: CalendarDays, label: "Built", value: property.yearBuilt },
  ];

  return (
    <>
      <div className="bg-ivory pb-24 pt-24 lg:pb-32 lg:pt-32">
        <div className="shell">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-ink/45 transition-colors hover:text-gold"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            All properties
          </Link>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-navy px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white">
                  {property.status}
                </span>
                <span className="rounded-full border border-gold/40 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-navy">
                  {property.type}
                </span>
              </div>

              <h1 className="mt-5 max-w-2xl font-display text-[clamp(1.9rem,3.8vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-navy text-balance">
                {property.name}
              </h1>

              <p className="mt-3 inline-flex items-center gap-2 text-[14px] text-ink/55">
                <MapPin className="size-4 text-gold" aria-hidden="true" />
                {property.location}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-[10px] uppercase tracking-[0.24em] text-ink/40">
                Guide price
              </p>
              <p className="mt-1 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold tracking-[-0.03em] text-navy">
                {property.priceLabel}
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <PropertyGallery images={property.gallery} name={property.name} />

              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-gold/25 bg-gold/25 sm:grid-cols-4">
                {specs.map((spec) => (
                  <div key={spec.label} className="bg-ivory px-5 py-6">
                    <spec.icon
                      className="size-4 text-gold"
                      aria-hidden="true"
                    />
                    <dt className="mt-3 text-[9.5px] uppercase tracking-[0.22em] text-ink/45">
                      {spec.label}
                    </dt>
                    <dd className="mt-1.5 font-display text-[17px] font-semibold text-navy">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <section className="mt-14">
                <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold tracking-[-0.03em] text-navy">
                  About this property
                </h2>
                <div className="mt-5 space-y-4">
                  {property.description.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 24)}
                      className="text-[15px] leading-[1.8] text-ink/65"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              <section className="mt-14">
                <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold tracking-[-0.03em] text-navy">
                  Key features
                </h2>
                <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
                  {property.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-[14px] leading-relaxed text-ink/70"
                    >
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-gold/40">
                        <Check
                          className="size-3 text-gold"
                          aria-hidden="true"
                        />
                      </span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-14">
                <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold tracking-[-0.03em] text-navy">
                  Amenities
                </h2>
                <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-navy/10 bg-navy/10 sm:grid-cols-3">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="bg-white px-4 py-3.5 text-[13px] text-ink/65"
                    >
                      {amenity}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-4 lg:sticky lg:top-28">
                <div className="rounded-[24px] border border-navy/10 bg-white p-7">
                  <div className="flex items-center gap-4">
                    <span className="relative size-14 overflow-hidden rounded-full bg-navy/5">
                      <Image
                        src={agent.portrait}
                        alt={agent.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>
                    <div>
                      <p className="text-[9.5px] uppercase tracking-[0.22em] text-ink/40">
                        Represented by
                      </p>
                      <p className="mt-1 font-display text-[16px] font-semibold text-navy">
                        {agent.name}
                      </p>
                      <p className="text-[12px] text-ink/50">{agent.role}</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2.5">
                    <a
                      href={`tel:${agent.phone.replace(/[^0-9+]/g, "")}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-navy-soft"
                    >
                      <Phone className="size-4 text-gold" aria-hidden="true" />
                      Contact agent
                    </a>
                    <a
                      href={`mailto:${agent.email}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-navy/15 px-6 py-3.5 text-[13px] font-medium text-navy transition-colors duration-300 hover:border-navy/40"
                    >
                      <Mail className="size-4" aria-hidden="true" />
                      Email the advisor
                    </a>
                    <FavoriteButton
                      slug={property.slug}
                      name={property.name}
                      labelled
                    />
                  </div>

                  <p className="mt-5 border-t border-navy/10 pt-4 text-[11.5px] leading-relaxed text-ink/45">
                    {site.hours} · Appointments seven days a week
                  </p>
                </div>

                <ViewingForm
                  propertyName={property.name}
                  agentName={agent.name}
                />
              </div>
            </aside>
          </div>
        </div>
      </div>

      <section className="bg-white py-24 lg:py-28">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow">Also available</span>
              <h2 className="mt-4 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-semibold tracking-[-0.03em] text-navy">
                Similar properties
              </h2>
            </div>
            <ActionLink
              href="/properties"
              variant="outlineDark"
              withArrow
              className="shrink-0"
            >
              Browse all
            </ActionLink>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => (
              <Reveal key={item.slug}>
                <PropertyCard property={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Arrange a private viewing"
        description="Our advisors can walk you through the property in person or over video, at a time that suits you."
        href="#viewing"
        label="Schedule a Viewing"
      />

      <MobileCtaBar
        priceLabel={property.priceLabel}
        phoneHref={`tel:${agent.phone.replace(/[^0-9+]/g, "")}`}
      />
    </>
  );
}

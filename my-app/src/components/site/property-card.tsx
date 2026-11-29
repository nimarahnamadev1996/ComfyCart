import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bath, BedDouble, Maximize } from "lucide-react";

import FavoriteButton from "@/components/site/favorite-button";
import type { Property } from "@/data/properties";
import { cn } from "@/lib/utils";

export default function PropertyCard({
  property,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  className,
}: {
  property: Property;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-navy/5">
        <Link
          href={`/properties/${property.slug}`}
          className="absolute inset-0 block"
          aria-label={`View ${property.name}, ${property.location}`}
        >
          <Image
            src={property.cover}
            alt={`${property.name} — ${property.type.toLowerCase()} in ${property.location}`}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-navy/45 via-navy/0 to-navy/0 opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
        </Link>

        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-navy backdrop-blur">
          {property.status}
        </span>

        <FavoriteButton
          slug={property.slug}
          name={property.name}
          className="absolute right-4 top-4 z-10"
        />

        <span className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-white/25 bg-navy/35 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur">
          {property.type}
        </span>
      </div>

      <div className="mt-5 flex flex-1 items-start justify-between gap-5">
        <div className="min-w-0">
          <h3 className="font-display text-[19px] font-semibold leading-snug tracking-[-0.02em] text-navy">
            <Link
              href={`/properties/${property.slug}`}
              className="transition-colors hover:text-gold"
            >
              {property.name}
            </Link>
          </h3>
          <p className="mt-1.5 text-[13px] text-ink/55">{property.location}</p>

          <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-ink/60">
            <li className="inline-flex items-center gap-1.5">
              <BedDouble className="size-3.5 text-gold" aria-hidden="true" />
              {property.beds} beds
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Bath className="size-3.5 text-gold" aria-hidden="true" />
              {property.baths} baths
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Maximize className="size-3.5 text-gold" aria-hidden="true" />
              {property.area.toLocaleString("en-US")} sq ft
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-end gap-3">
          <p className="whitespace-nowrap font-display text-[17px] font-semibold text-navy">
            {property.priceLabel}
          </p>
          <Link
            href={`/properties/${property.slug}`}
            aria-label={`View details for ${property.name}`}
            className="inline-flex size-10 items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-300 group-hover:border-navy group-hover:bg-navy group-hover:text-ivory"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

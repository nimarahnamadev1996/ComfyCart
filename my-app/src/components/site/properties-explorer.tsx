"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  Heart,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import PropertyCard from "@/components/site/property-card";
import {
  bathOptions,
  bedOptions,
  filterProperties,
  locations,
  priceRanges,
  properties,
  propertyTypes,
  sortOptions,
  type PropertyFilters,
} from "@/data/properties";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[9.5px] font-medium uppercase tracking-[0.24em] text-ink/45"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-11 w-full appearance-none rounded-xl border border-navy/[0.12] bg-white pl-3.5 pr-9 text-[13.5px] font-medium text-navy transition-colors focus:border-gold focus:outline-none"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-ink/40"
        />
      </div>
    </div>
  );
}

const emptyFilters: PropertyFilters = {
  query: "",
  location: "any",
  type: "any",
  price: "any",
  beds: "0",
  baths: "0",
  sort: "featured",
  saved: "false",
};

function toQueryString(filters: PropertyFilters) {
  const params = new URLSearchParams();
  if (filters.query) params.set("query", filters.query);
  if (filters.location && filters.location !== "any")
    params.set("location", filters.location);
  if (filters.type && filters.type !== "any") params.set("type", filters.type);
  if (filters.price && filters.price !== "any")
    params.set("price", filters.price);
  if (filters.beds && filters.beds !== "0") params.set("beds", filters.beds);
  if (filters.baths && filters.baths !== "0") params.set("baths", filters.baths);
  if (filters.sort && filters.sort !== "featured")
    params.set("sort", filters.sort);
  if (filters.saved === "true") params.set("saved", "true");
  return params.toString();
}

function Explorer() {
  const params = useSearchParams();
  const pathname = usePathname();
  const { favorites } = useFavorites();
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState<PropertyFilters>(() => ({
    ...emptyFilters,
    query: params.get("query") ?? "",
    location: params.get("location") ?? "any",
    type: params.get("type") ?? "any",
    price: params.get("price") ?? "any",
    beds: params.get("beds") ?? "0",
    baths: params.get("baths") ?? "0",
    sort: params.get("sort") ?? "featured",
    saved: params.get("saved") ?? "false",
  }));

  // Keep the URL shareable without making the router the source of truth.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const search = toQueryString(filters);
      window.history.replaceState(
        null,
        "",
        search ? `${pathname}?${search}` : pathname,
      );
    }, 300);
    return () => window.clearTimeout(timer);
  }, [filters, pathname]);

  const results = useMemo(
    () => filterProperties(filters, favorites),
    [filters, favorites],
  );

  const update = (key: keyof PropertyFilters, value: string) =>
    setFilters((current) => ({ ...current, [key]: value }));

  const activeCount = [
    filters.query,
    filters.location !== "any" ? filters.location : "",
    filters.type !== "any" ? filters.type : "",
    filters.price !== "any" ? filters.price : "",
    filters.beds !== "0" ? filters.beds : "",
    filters.baths !== "0" ? filters.baths : "",
    filters.saved === "true" ? "saved" : "",
  ].filter(Boolean).length;

  const reset = () => setFilters({ ...emptyFilters });

  return (
    <div className="shell pb-24 pt-12 lg:pb-32">
      <div className="rounded-[24px] border border-navy/10 bg-white p-5 shadow-[0_20px_50px_-40px_rgba(10,17,40,0.5)] sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <div className="flex flex-1 flex-col gap-1.5">
            <label
              htmlFor="property-search"
              className="text-[9.5px] font-medium uppercase tracking-[0.24em] text-ink/45"
            >
              Search
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/35"
              />
              <input
                id="property-search"
                type="search"
                value={filters.query ?? ""}
                onChange={(event) => update("query", event.target.value)}
                placeholder="Search by name, location or type"
                className="h-11 w-full rounded-xl border border-navy/[0.12] bg-white pl-10 pr-4 text-[13.5px] text-navy placeholder:text-ink/40 transition-colors focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          <div className="hidden flex-1 gap-4 lg:flex">
            <Select
              id="filter-location"
              label="Location"
              value={filters.location ?? "any"}
              onChange={(value) => update("location", value)}
              options={[
                { label: "All locations", value: "any" },
                ...locations.map((city) => ({ label: city, value: city })),
              ]}
            />
            <Select
              id="filter-type"
              label="Property type"
              value={filters.type ?? "any"}
              onChange={(value) => update("type", value)}
              options={[
                { label: "Any type", value: "any" },
                ...propertyTypes.map((item) => ({ label: item, value: item })),
              ]}
            />
            <Select
              id="filter-price"
              label="Price range"
              value={filters.price ?? "any"}
              onChange={(value) => update("price", value)}
              options={priceRanges}
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((open) => !open)}
            aria-expanded={showFilters}
            aria-controls="property-filters"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-navy/[0.12] px-4 text-[13px] font-medium text-navy transition-colors hover:border-navy/40 lg:hidden"
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            Filters
            {activeCount > 0 ? (
              <span className="ml-1 inline-flex size-5 items-center justify-center rounded-full bg-gold text-[10px] font-semibold text-navy">
                {activeCount}
              </span>
            ) : null}
          </button>
        </div>

        <div
          id="property-filters"
          className={cn(
            "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6",
            !showFilters && "hidden lg:grid",
          )}
        >
          <div className="lg:hidden">
            <Select
              id="filter-location-mobile"
              label="Location"
              value={filters.location ?? "any"}
              onChange={(value) => update("location", value)}
              options={[
                { label: "All locations", value: "any" },
                ...locations.map((city) => ({ label: city, value: city })),
              ]}
            />
          </div>
          <div className="lg:hidden">
            <Select
              id="filter-type-mobile"
              label="Property type"
              value={filters.type ?? "any"}
              onChange={(value) => update("type", value)}
              options={[
                { label: "Any type", value: "any" },
                ...propertyTypes.map((item) => ({ label: item, value: item })),
              ]}
            />
          </div>
          <div className="lg:hidden">
            <Select
              id="filter-price-mobile"
              label="Price range"
              value={filters.price ?? "any"}
              onChange={(value) => update("price", value)}
              options={priceRanges}
            />
          </div>

          <Select
            id="filter-beds"
            label="Bedrooms"
            value={filters.beds ?? "0"}
            onChange={(value) => update("beds", value)}
            options={bedOptions.map((option) => ({
              ...option,
              label: option.value === "0" ? "Any" : `${option.label} beds`,
            }))}
          />
          <Select
            id="filter-baths"
            label="Bathrooms"
            value={filters.baths ?? "0"}
            onChange={(value) => update("baths", value)}
            options={bathOptions.map((option) => ({
              ...option,
              label: option.value === "0" ? "Any" : `${option.label} baths`,
            }))}
          />
          <Select
            id="filter-sort"
            label="Sort by"
            value={filters.sort ?? "featured"}
            onChange={(value) => update("sort", value)}
            options={sortOptions}
          />

          <button
            type="button"
            onClick={() =>
              update("saved", filters.saved === "true" ? "false" : "true")
            }
            aria-pressed={filters.saved === "true"}
            className={cn(
              "mt-[22px] inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-[13px] font-medium transition-colors",
              filters.saved === "true"
                ? "border-gold bg-gold/10 text-navy"
                : "border-navy/[0.12] text-ink/60 hover:border-navy/40 hover:text-navy",
            )}
          >
            <Heart
              className={cn(
                "size-4",
                filters.saved === "true" ? "fill-gold text-gold" : "",
              )}
              aria-hidden="true"
            />
            Saved{favorites.length > 0 ? ` (${favorites.length})` : ""}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4">
          <p className="text-[12.5px] text-ink/55" aria-live="polite">
            <span className="font-medium text-navy">{results.length}</span>{" "}
            {results.length === 1 ? "property" : "properties"}
            {activeCount > 0 ? " matching your filters" : " available"}
          </p>
          {activeCount > 0 ? (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink/55 transition-colors hover:text-gold"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {results.length > 0 ? (
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((property, index) => (
            <PropertyCard
              key={property.slug}
              property={property}
              priority={index < 3}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center rounded-[24px] border border-dashed border-navy/15 px-6 py-20 text-center">
          <h2 className="font-display text-2xl font-semibold text-navy">
            No properties match those filters
          </h2>
          <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-ink/55">
            {filters.saved === "true"
              ? "You haven't saved any properties yet. Tap the heart on any home to keep it here."
              : "Try widening the price range, or browse the full collection."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-7 inline-flex h-11 items-center rounded-full bg-navy px-6 text-[13px] font-medium text-white transition-colors hover:bg-navy-soft"
          >
            Show all properties
          </button>
        </div>
      )}

      <p className="mt-16 text-center text-[12px] uppercase tracking-[0.22em] text-ink/35">
        {properties.length} residences · private listings available on request
      </p>
    </div>
  );
}

export default function PropertiesExplorer() {
  return (
    <Suspense
      fallback={
        <div className="shell py-24 text-center text-sm text-ink/50">
          Loading properties…
        </div>
      }
    >
      <Explorer />
    </Suspense>
  );
}

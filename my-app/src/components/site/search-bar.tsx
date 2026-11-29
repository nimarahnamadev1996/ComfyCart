"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Search } from "lucide-react";

import {
  locations,
  priceRanges,
  propertyTypes,
} from "@/data/properties";
import { cn } from "@/lib/utils";

function Field({
  label,
  value,
  onChange,
  options,
  id,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
  id: string;
}) {
  return (
    <div className="relative flex flex-col gap-1.5 px-5 py-4 text-left">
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
          className="w-full appearance-none bg-transparent pr-6 text-[14px] font-medium text-navy focus:outline-none"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/2 size-3.5 -translate-y-1/2 text-ink/40"
        />
      </div>
    </div>
  );
}

export default function SearchBar({ className }: { className?: string }) {
  const router = useRouter();
  const [location, setLocation] = useState("any");
  const [type, setType] = useState("any");
  const [price, setPrice] = useState("any");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (location !== "any") params.set("location", location);
    if (type !== "any") params.set("type", type);
    if (price !== "any") params.set("price", price);
    const query = params.toString();
    router.push(query ? `/properties?${query}` : "/properties");
  };

  return (
    <form
      onSubmit={submit}
      role="search"
      aria-label="Search properties"
      className={cn(
        "grid gap-px overflow-hidden rounded-[22px] bg-navy/10 shadow-[0_24px_60px_-30px_rgba(10,17,40,0.55)] sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_auto] lg:items-stretch",
        className,
      )}
    >
      <div className="bg-white">
        <Field
          id="hero-location"
          label="Location"
          value={location}
          onChange={setLocation}
          options={[
            { label: "All locations", value: "any" },
            ...locations.map((city) => ({ label: city, value: city })),
          ]}
        />
      </div>

      <div className="bg-white">
        <Field
          id="hero-type"
          label="Property type"
          value={type}
          onChange={setType}
          options={[
            { label: "Any type", value: "any" },
            ...propertyTypes.map((item) => ({ label: item, value: item })),
          ]}
        />
      </div>

      <div className="bg-white">
        <Field
          id="hero-price"
          label="Price range"
          value={price}
          onChange={setPrice}
          options={priceRanges}
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2.5 bg-navy px-8 py-5 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-navy-soft sm:col-span-2 lg:col-span-1 lg:py-0"
      >
        <Search className="size-4 text-gold" aria-hidden="true" />
        Search
      </button>
    </form>
  );
}

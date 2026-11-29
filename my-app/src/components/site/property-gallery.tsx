"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

import { cn } from "@/lib/utils";

export default function PropertyGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  const step = useCallback(
    (direction: 1 | -1) => {
      setActive((current) => {
        const next = current + direction;
        if (next < 0) return images.length - 1;
        if (next >= images.length) return 0;
        return next;
      });
    },
    [images.length],
  );

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  return (
    <div>
      <div className="group relative aspect-[16/11] overflow-hidden rounded-[26px] bg-navy/5">
        <Image
          key={images[active]}
          src={images[active]}
          alt={`${name} — view ${active + 1} of ${images.length}`}
          fill
          priority
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="animate-in fade-in object-cover duration-500"
        />

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="absolute bottom-4 right-4 inline-flex h-11 items-center gap-2 rounded-full border border-white/40 bg-navy/55 px-5 text-[12.5px] font-medium text-white backdrop-blur transition-colors duration-300 hover:border-gold hover:text-gold"
        >
          <Maximize2 className="size-3.5" aria-hidden="true" />
          View gallery
        </button>

        <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-navy/55 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] text-white backdrop-blur">
          {active + 1} / {images.length}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
        {images.map((src, index) => (
          <button
            key={`${src}-${index}`}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show image ${index + 1} of ${images.length}`}
            aria-current={index === active}
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-xl transition-all duration-300",
              index === active
                ? "ring-2 ring-gold ring-offset-2 ring-offset-ivory"
                : "opacity-65 hover:opacity-100",
            )}
          >
            <Image
              src={src}
              alt=""
              fill
              loading="lazy"
              sizes="(min-width: 640px) 18vw, 24vw"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${name} gallery`}
          className="animate-in fade-in fixed inset-0 z-[100] flex flex-col bg-navy-deep/[0.97] duration-300"
        >
          <div className="flex items-center justify-between px-5 py-4 text-white sm:px-8">
            <p className="text-[12px] uppercase tracking-[0.22em] text-white/60">
              {name} · {active + 1} / {images.length}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              autoFocus
              aria-label="Close gallery"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex-1">
            <Image
              key={`full-${images[active]}`}
              src={images[active]}
              alt={`${name} — view ${active + 1} of ${images.length}`}
              fill
              sizes="100vw"
              className="animate-in fade-in object-contain p-4 duration-500 sm:p-8"
            />

            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy/40 text-white backdrop-blur transition-colors hover:border-gold hover:text-gold sm:left-6"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy/40 text-white backdrop-blur transition-colors hover:border-gold hover:text-gold sm:right-6"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

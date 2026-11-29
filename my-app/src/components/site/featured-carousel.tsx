"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import PropertyCard from "@/components/site/property-card";
import type { Property } from "@/data/properties";
import { cn } from "@/lib/utils";

export default function FeaturedCarousel({
  properties,
}: {
  properties: Property[];
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef({
    active: false,
    startX: 0,
    startScroll: 0,
    moved: false,
  });
  const justDragged = useRef(false);

  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-carousel-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.85;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const el = scroller.current;
    if (!el) return;
    drag.current = {
      active: true,
      startX: event.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    el.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = scroller.current;
    if (!el || !drag.current.active) return;

    const distance = event.clientX - drag.current.startX;
    if (Math.abs(distance) > 4) drag.current.moved = true;
    if (drag.current.moved) {
      el.scrollLeft = drag.current.startScroll - distance;
    }
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    if (drag.current.moved) {
      justDragged.current = true;
      window.setTimeout(() => {
        justDragged.current = false;
      }, 80);
    }
    const el = scroller.current;
    if (el?.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div>
      <div className="mt-10 flex items-end justify-between gap-6">
        <p className="max-w-sm text-[14px] leading-[1.7] text-ink/55">
          Seven featured residences from the current Horizon collection —
          private listings are available on request.
        </p>
        <div className="hidden items-center gap-3 sm:flex">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={atStart}
            aria-label="Previous properties"
            className="inline-flex size-12 items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-300 hover:border-navy hover:bg-navy hover:text-ivory disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-navy/15 disabled:hover:bg-transparent disabled:hover:text-navy"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={atEnd}
            aria-label="Next properties"
            className="inline-flex size-12 items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-300 hover:border-navy hover:bg-navy hover:text-ivory disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-navy/15 disabled:hover:bg-transparent disabled:hover:text-navy"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={scroller}
        role="region"
        aria-label="Featured properties carousel"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(event) => {
          if (justDragged.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollByCard(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollByCard(-1);
          }
        }}
        className={cn(
          "no-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2",
          "cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-gold",
        )}
      >
        {properties.map((property, index) => (
          <div
            key={property.slug}
            data-carousel-card
            className="w-[86vw] max-w-[420px] shrink-0 snap-start sm:w-[420px] lg:w-[440px]"
          >
            <PropertyCard
              property={property}
              priority={index === 0}
              sizes="(min-width: 1024px) 440px, (min-width: 640px) 420px, 86vw"
            />
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-navy/10">
          <div
            className="h-px origin-left bg-gold transition-transform duration-200 ease-out"
            style={{
              transform: `scaleX(${0.18 + progress * 0.82})`,
            }}
          />
        </div>
        <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink/40">
          Drag or swipe
        </span>
      </div>
    </div>
  );
}

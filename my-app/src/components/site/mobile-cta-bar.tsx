import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Bath, BedDouble, Check, MapPin, Phone } from "lucide-react";

export default function MobileCtaBar({
  priceLabel,
  phoneHref,
}: {
  priceLabel: string;
  phoneHref: string;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy/95 px-4 py-3 backdrop-blur-md lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[9px] uppercase tracking-[0.22em] text-white/45">
            Guide price
          </p>
          <p className="font-display text-[17px] font-semibold text-white">
            {priceLabel}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={phoneHref}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-[12.5px] font-medium text-white"
          >
            <Phone className="size-3.5 text-gold" aria-hidden="true" />
            Call
          </a>
          <a
            href="#viewing"
            className="inline-flex h-11 items-center rounded-full bg-gold px-5 text-[12.5px] font-medium text-navy"
          >
            Schedule
          </a>
        </div>
      </div>
    </div>
  );
}

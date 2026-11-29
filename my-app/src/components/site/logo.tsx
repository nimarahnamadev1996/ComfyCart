import Link from "next/link";

import { cn } from "@/lib/utils";

export function HorizonMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-8", className)}
    >
      <path d="M3.5 27.5V14.2L16 4.5l12.5 9.7v13.3" />
      <path d="M11.2 27.5v-8.4a4.8 4.8 0 0 1 9.6 0v8.4" />
      <path d="M16 14.2v4.9" />
    </svg>
  );
}

export default function Logo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const isLight = tone === "light";

  return (
    <Link
      href="/"
      aria-label="Horizon Properties — home"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <span className="text-gold transition-transform duration-500 group-hover:-translate-y-0.5">
        <HorizonMark className="size-7 sm:size-8" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[13px] font-semibold tracking-[0.26em] sm:text-[15px]",
            isLight ? "text-white" : "text-navy",
          )}
        >
          HORIZON
        </span>
        <span
          className={cn(
            "mt-1.5 text-[8px] font-medium uppercase tracking-[0.42em] sm:text-[9px]",
            isLight ? "text-white/55" : "text-navy/50",
          )}
        >
          Properties
        </span>
      </span>
    </Link>
  );
}

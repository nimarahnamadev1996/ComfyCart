import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type Variant =
  | "navy"
  | "gold"
  | "ivory"
  | "outlineLight"
  | "outlineDark";

const base =
  "group/btn inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-7 text-[13px] font-medium tracking-[0.02em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

const variants: Record<Variant, string> = {
  navy: "bg-navy text-ivory hover:bg-navy-soft",
  gold: "bg-gold text-navy hover:bg-gold-soft",
  ivory: "bg-ivory text-navy hover:bg-white",
  outlineLight:
    "border border-white/35 text-white hover:border-gold/80 hover:text-gold",
  outlineDark:
    "border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-ivory",
};

function Arrow({ withArrow }: { withArrow?: boolean }) {
  if (!withArrow) return null;
  return (
    <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
  );
}

type ActionProps = {
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function ActionLink({
  variant = "navy",
  withArrow = false,
  className,
  children,
  ...props
}: ActionProps & Omit<ComponentProps<typeof Link>, "children" | "className">) {
  return (
    <Link className={cn(base, variants[variant], className)} {...props}>
      {children}
      <Arrow withArrow={withArrow} />
    </Link>
  );
}

export function ActionButton({
  variant = "navy",
  withArrow = false,
  className,
  children,
  ...props
}: ActionProps & Omit<ComponentProps<"button">, "children" | "className">) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
      <Arrow withArrow={withArrow} />
    </button>
  );
}

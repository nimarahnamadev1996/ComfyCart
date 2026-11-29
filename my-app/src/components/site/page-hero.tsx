import { cn } from "@/lib/utils";

export default function PageHero({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-navy pb-16 pt-32 text-white sm:pb-20 lg:pb-24 lg:pt-40",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-[26rem] rounded-full bg-gold/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />

      <div className="shell relative">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-balance">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-white/60 sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}

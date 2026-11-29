import { KeyRound } from "lucide-react";

import { ActionLink } from "@/components/site/action";
import Reveal from "@/components/site/reveal";

export default function CtaSection({
  title = "Ready to Find Your Perfect Property?",
  description = "Let our experts guide you to the right home or investment.",
  href = "/contact",
  label = "Get in Touch",
}: {
  title?: string;
  description?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="bg-mist">
      <div className="shell py-16 lg:py-20">
        <Reveal>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            <div className="flex items-start gap-6 sm:items-center sm:gap-8">
              <span
                aria-hidden="true"
                className="hidden size-16 shrink-0 items-center justify-center rounded-full border border-navy/15 text-navy sm:inline-flex"
              >
                <KeyRound className="size-6" strokeWidth={1.4} />
              </span>
              <div>
                <h2 className="max-w-xl font-display text-[clamp(1.6rem,2.6vw,2.35rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-navy text-balance">
                  {title}
                </h2>
                <p className="mt-3 max-w-md text-[15px] leading-[1.7] text-ink/60">
                  {description}
                </p>
              </div>
            </div>

            <ActionLink
              href={href}
              variant="navy"
              withArrow
              className="shrink-0 self-start lg:self-auto"
            >
              {label}
            </ActionLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

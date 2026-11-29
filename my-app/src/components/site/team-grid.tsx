import Image from "next/image";
import { Mail } from "lucide-react";

import type { Agent } from "@/data/properties";

export default function TeamGrid({
  agents,
  columns = "lg:grid-cols-4",
}: {
  agents: Agent[];
  columns?: string;
}) {
  return (
    <div className={`grid gap-8 sm:grid-cols-2 ${columns}`}>
      {agents.map((agent) => (
        <article key={agent.id} className="group">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-navy/5">
            <Image
              src={agent.portrait}
              alt={`${agent.name}, ${agent.role} at Horizon Properties`}
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/45 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>

          <div className="mt-5 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-navy">
                {agent.name}
              </h3>
              <p className="mt-1 text-[12.5px] uppercase tracking-[0.16em] text-ink/45">
                {agent.role}
              </p>
            </div>
            <a
              href={`mailto:${agent.email}`}
              aria-label={`Email ${agent.name}`}
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-navy/15 text-navy/60 transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              <Mail className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

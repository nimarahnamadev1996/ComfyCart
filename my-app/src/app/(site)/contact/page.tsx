import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import ContactForm from "@/components/site/contact-form";
import PageHero from "@/components/site/page-hero";
import Reveal from "@/components/site/reveal";
import { ctaImage, site, socials } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Speak with a Horizon Properties advisor about buying, selling, investing or a private valuation.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about the property."
        description="Tell us what you're looking for — or what you're thinking of selling. An advisor will reply within one working day."
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="rounded-[26px] border border-navy/10 bg-white p-7 sm:p-9">
              <h2 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-navy">
                Direct lines
              </h2>

              <ul className="mt-6 space-y-5 text-[14px] text-ink/70">
                <li>
                  <a
                    href={site.phoneHref}
                    className="group flex items-start gap-3 transition-colors hover:text-gold"
                  >
                    <Phone
                      className="mt-0.5 size-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-[9.5px] uppercase tracking-[0.22em] text-ink/40">
                        Telephone
                      </span>
                      {site.phone}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="group flex items-start gap-3 transition-colors hover:text-gold"
                  >
                    <Mail
                      className="mt-0.5 size-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-[9.5px] uppercase tracking-[0.22em] text-ink/40">
                        Email
                      </span>
                      {site.email}
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[9.5px] uppercase tracking-[0.22em] text-ink/40">
                      Office
                    </span>
                    {site.address}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 size-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[9.5px] uppercase tracking-[0.22em] text-ink/40">
                      Hours
                    </span>
                    {site.hours}
                  </span>
                </li>
              </ul>

              <ul className="mt-8 flex flex-wrap gap-2 border-t border-navy/10 pt-6">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex h-9 items-center rounded-full border border-navy/15 px-4 text-[11.5px] font-medium text-ink/60 transition-colors hover:border-gold hover:text-gold"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-[26px] bg-navy/5">
              <Image
                src={ctaImage}
                alt="Horizon Properties office exterior at dusk"
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
              <p className="absolute bottom-5 left-6 text-[11px] uppercase tracking-[0.22em] text-white/85">
                Austin · By appointment
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

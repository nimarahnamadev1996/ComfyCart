"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, Phone, X } from "lucide-react";

import Logo from "@/components/site/logo";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const isHome = pathname === "/";
  const solid = scrolled || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          solid
            ? "border-b border-white/10 bg-navy/95 shadow-[0_1px_0_rgba(197,160,89,0.16)] backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-navy/60 to-transparent",
        )}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6 lg:h-20">
          <Logo tone="light" />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-9">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative inline-block py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-300 xl:text-[12px] xl:tracking-[0.16em]",
                        active
                          ? "text-gold"
                          : "text-white/75 hover:text-white",
                      )}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ease-out",
                          active
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2.5 rounded-full border border-white/25 px-5 py-2.5 text-[12.5px] font-medium text-white transition-colors duration-300 hover:border-gold hover:text-gold md:inline-flex"
            >
              <Phone className="size-3.5 text-gold" aria-hidden="true" />
              {site.phone}
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "fixed inset-0 z-[60] lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close navigation menu"
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 h-full w-full bg-navy-deep/70 backdrop-blur-sm transition-opacity duration-500",
            open ? "opacity-100" : "opacity-0",
          )}
        />

        <div
          className={cn(
            "absolute right-0 top-0 flex h-full w-full max-w-[22rem] flex-col bg-navy px-7 pb-10 pt-5 shadow-2xl transition-transform duration-500 ease-out",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between">
            <Logo tone="light" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-12">
            <ul className="flex flex-col">
              {navLinks.map((link, index) => {
                const active = isActive(link.href);
                return (
                  <li
                    key={link.href}
                    className="border-b border-white/[0.08]"
                    style={{
                      transitionDelay: open ? `${120 + index * 55}ms` : "0ms",
                    }}
                  >
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-baseline gap-3 py-4 font-display text-[22px] font-medium tracking-[-0.02em] transition-all duration-500",
                        open
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0",
                        active ? "text-gold" : "text-white hover:text-gold",
                      )}
                    >
                      <span className="text-[10px] font-medium tracking-[0.2em] text-gold/60">
                        0{index + 1}
                      </span>
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto space-y-3 pt-10">
            <a
              href={site.phoneHref}
              className="flex items-center gap-3 text-[15px] text-white transition-colors hover:text-gold"
            >
              <Phone className="size-4 text-gold" aria-hidden="true" />
              {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-3 text-[15px] text-white/80 transition-colors hover:text-gold"
            >
              <Mail className="size-4 text-gold" aria-hidden="true" />
              {site.email}
            </a>
            <p className="pt-4 text-[11px] uppercase tracking-[0.22em] text-white/35">
              {site.hours}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

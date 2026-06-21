"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { navLinks, site } from "@/lib/site";
import { ButtonLink } from "@/components/button-link";

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex items-baseline gap-2 font-display text-xl font-medium tracking-tightest text-ink"
    >
      <span>Asami</span>
      <span className="text-vermilion">Global</span>
    </Link>
  );
}

function LanguageToggle({ className }: { className?: string }) {
  // Bilingual-ready: EN is active; JA route reserved for future i18n.
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-pill border border-ink/15 p-0.5 text-xs font-semibold",
        className,
      )}
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        aria-pressed="true"
        className="rounded-pill bg-ink px-3 py-1 text-cream"
      >
        EN
      </button>
      <button
        type="button"
        disabled
        className="cursor-not-allowed px-3 py-1 text-stone"
        title="日本語 — coming soon"
        lang="ja"
      >
        日本語
      </button>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4 sm:pt-5">
      <div className="mx-auto w-full max-w-content px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-4 rounded-pill border border-ink/5 bg-white/90 px-5 py-3 shadow-lift backdrop-blur-md sm:px-6"
        >
          <Wordmark />

          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "relative text-[15px] font-medium transition-colors duration-200 hover:text-vermilion",
                    isActive(link.href) ? "text-ink" : "text-charcoal",
                  )}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1.5 left-0 h-1 w-1 rounded-full bg-vermilion"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageToggle />
            <ButtonLink href="/contact" variant="navy" size="md" icon={false}>
              Partner
            </ButtonLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-200 hover:bg-sand"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 top-0 z-40 flex flex-col bg-cream px-6 pb-10 pt-24 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between border-b border-ink/10 py-4 font-display text-2xl font-medium tracking-tightest",
                    isActive(link.href) ? "text-vermilion" : "text-ink",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ButtonLink
              href="/contact"
              variant="navy"
              size="lg"
              className="w-full"
            >
              Partner with us
            </ButtonLink>
          </div>
          <p className="mt-auto pt-8 text-sm text-stone">
            {site.legalName} · Tokyo + Makinohara
          </p>
        </div>
      )}
    </header>
  );
}

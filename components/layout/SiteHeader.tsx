"use client";

import { Mail, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { firmDetails, getContent } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const content = getContent("en");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#C6A15B]/25 bg-[#151515] text-[#EDE6D6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#C6A15B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#151515]"
      >
        {content.nav.skipToContent}
      </a>

      {/* Utility contact bar */}
      <div className="hidden border-b border-[#2C2923] bg-[#151515] sm:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-1.5 text-xs text-[#C4BCA9] sm:px-8">
          <span className="truncate">
            {firmDetails.address.city}, {firmDetails.address.state}
          </span>
          <div className="flex items-center gap-5">
            <a
              href={firmDetails.contact.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A15B]"
            >
              <Phone aria-hidden="true" className="h-3.5 w-3.5 text-[#C6A15B]" />
              <span>{firmDetails.contact.phoneDisplay}</span>
            </a>
            <a
              href={firmDetails.contact.emailHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A15B]"
            >
              <Mail aria-hidden="true" className="h-3.5 w-3.5 text-[#C6A15B]" />
              <span>{firmDetails.contact.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center py-1"
          aria-label={`${firmDetails.name} — Home`}
        >
          <Image
            src="/logo.png"
            alt={`${firmDetails.name} logo`}
            width={185}
            height={60}
            priority
            className="h-12 w-auto object-contain sm:h-13"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {content.nav.items.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-[#C6A15B]"
                    : "text-[#EDE6D6] hover:text-[#C6A15B]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/book-consultation"
            className="inline-flex items-center justify-center rounded-sm bg-[#C6A15B] px-4 py-2.5 text-sm font-semibold text-[#151515] transition-colors hover:bg-[#A8843F]"
          >
            {content.nav.bookConsultationLabel}
          </Link>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={firmDetails.contact.phoneHref}
            aria-label={`Call ${firmDetails.contact.phoneDisplay}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#2C2923] text-[#C6A15B] transition-colors hover:border-[#C6A15B]"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
          </a>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#2C2923] text-[#EDE6D6] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#2C2923] bg-[#151515] px-5 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {content.nav.items.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-sm px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-[#1E1E1E] text-[#C6A15B]"
                      : "text-[#EDE6D6] hover:bg-[#1E1E1E] hover:text-[#C6A15B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/team"
              className="rounded-sm px-3 py-2.5 text-base font-medium text-[#EDE6D6] transition-colors hover:bg-[#1E1E1E] hover:text-[#C6A15B]"
            >
              Our Team
            </Link>
          </nav>

          <div className="mt-4 border-t border-[#2C2923] pt-4">
            <Link
              href="/book-consultation"
              className="block w-full rounded-sm bg-[#C6A15B] px-4 py-3 text-center text-sm font-semibold text-[#151515] transition-colors hover:bg-[#A8843F]"
            >
              {content.nav.bookConsultationLabel}
            </Link>

            <div className="mt-4 flex flex-col gap-2 text-sm text-[#C4BCA9]">
              <a
                href={firmDetails.contact.phoneHref}
                className="inline-flex items-center gap-2 py-1 hover:text-[#C6A15B]"
              >
                <Phone aria-hidden="true" className="h-4 w-4 text-[#C6A15B]" />
                <span>{firmDetails.contact.phoneDisplay}</span>
              </a>
              <a
                href={firmDetails.contact.emailHref}
                className="inline-flex items-center gap-2 py-1 hover:text-[#C6A15B]"
              >
                <Mail aria-hidden="true" className="h-4 w-4 text-[#C6A15B]" />
                <span>{firmDetails.contact.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

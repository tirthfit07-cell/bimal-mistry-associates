import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { firmDetails, getContent } from "@/content/site";

export function SiteFooter() {
  const content = getContent("en");
  // Fixed year avoids server/client hydration mismatch.
  // Update once per year.
  const currentYear = 2026;

  return (
    <footer className="border-t border-[#C6A15B]/30 bg-[#151515] text-[#EDE6D6]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Firm Identity */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt={`${firmDetails.name} logo`}
                width={200}
                height={65}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C4BCA9]">
              {content.footer.tagline}
            </p>
            <p className="mt-3 text-xs text-[#C4BCA9]/80">
              Status: {firmDetails.professionalStatus}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h2 className="font-serif text-base font-semibold tracking-wide text-[#C6A15B]">
              {content.footer.quickLinksHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {content.nav.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#EDE6D6]/90 transition-colors hover:text-[#C6A15B]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/team"
                  className="text-[#EDE6D6]/90 transition-colors hover:text-[#C6A15B]"
                >
                  Our Team
                </Link>
              </li>
              <li>
                <Link
                  href="/book-consultation"
                  className="text-[#EDE6D6]/90 transition-colors hover:text-[#C6A15B]"
                >
                  {content.nav.bookConsultationLabel}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="md:col-span-4">
            <h2 className="font-serif text-base font-semibold tracking-wide text-[#C6A15B]">
              {content.footer.contactHeading}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#EDE6D6]/90">
              <li className="flex items-start gap-2.5">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]"
                />
                <address className="not-italic leading-relaxed">
                  {firmDetails.address.full}
                </address>
              </li>
              <li>
                <a
                  href={firmDetails.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#C6A15B]"
                >
                  <Phone
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#C6A15B]"
                  />
                  <span>{firmDetails.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={firmDetails.contact.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#C6A15B]"
                >
                  <Mail
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#C6A15B]"
                  />
                  <span>{firmDetails.contact.email}</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 border-t border-[#2C2923] pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C6A15B]">
                {content.footer.legalHeading}
              </p>
              <div className="mt-2 flex flex-wrap gap-4 text-sm">
                <Link
                  href="/privacy-policy"
                  className="text-[#EDE6D6]/90 underline-offset-4 hover:text-[#C6A15B] hover:underline"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/disclaimer"
                  className="text-[#EDE6D6]/90 underline-offset-4 hover:text-[#C6A15B] hover:underline"
                >
                  Disclaimer
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-[#2C2923] pt-6 text-xs text-[#C4BCA9]">
          <p className="leading-relaxed">{content.footer.disclaimerNote}</p>
          <p className="mt-3">
            &copy; {currentYear} {content.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

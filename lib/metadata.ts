import type { Metadata } from "next";
import { firmDetails, getContent } from "@/content/site";

export function getBaseUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl && (envUrl.startsWith("https://") || envUrl.startsWith("http://"))) {
    return envUrl.replace(/\/+$/, "");
  }
  const configured = firmDetails.domain.trim();
  if (configured.startsWith("https://") || configured.startsWith("http://")) {
    return configured.replace(/\/+$/, "");
  }
  return "http://localhost:3000";
}

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetaOptions): Metadata {
  const baseUrl = getBaseUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath === "/" ? "" : normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: `${title} | ${firmDetails.name}`,
      description,
      url,
      siteName: firmDetails.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${baseUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: `${firmDetails.name} — Taxation, Accounting & Financial Compliance`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${firmDetails.name}`,
      description,
      images: [`${baseUrl}/og-image.png`],
    },
  };
}

export function buildProfessionalServiceJsonLd() {
  const baseUrl = getBaseUrl();
  const content = getContent("en");

  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    name: firmDetails.name,
    description: content.seo.defaultDescription,
    url: baseUrl,
    image: `${baseUrl}/og-image.png`,
    logo: `${baseUrl}/logo.png`,
    telephone: firmDetails.contact.phoneDisplay,
    email: firmDetails.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${firmDetails.address.line1}, ${firmDetails.address.line2}`,
      addressLocality: firmDetails.address.city,
      addressRegion: firmDetails.address.state,
      postalCode: firmDetails.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Nadiad",
    },
    hasMap: firmDetails.address.googleMapsShareUrl,
  };
}

import { enContent } from "@/content/locales/en";
import type {
  FeatureFlags,
  FirmDetails,
  LocaleContent,
  SupportedLocale,
} from "@/content/types";

/**
 * Single typed configuration file for Bimal Mistry & Associates.
 * Edit firm details, feature flags, and active service categories here.
 * Copy text lives in /content/locales/en.ts (structured so Gujarati `gu.ts` can be added later).
 */

export const featureFlags: FeatureFlags = {
  // Keep false until firm confirms ICAI / regulatory permissibility
  enableTestimonials: false,
  enableFloatingWhatsApp: false,
  enablePromotionalSections: false,
};

export const firmDetails: FirmDetails = {
  name: "Bimal Mistry & Associates",
  shortName: "Bimal Mistry",
  professionalStatus: "[CA firm / tax & accounting consultancy: CONFIRM]",
  proprietorOrPartners: "Bimal Mistry (Proprietor — [CONFIRM QUALIFICATIONS])",
  yearEstablished: "[FILL IN]",
  domain: "[FILL IN DOMAIN — e.g. https://bimalmistryassociates.in]",
  address: {
    line1: "Fourth Floor, Old Jayant Shah Hospital Building",
    line2: "415 Center Square, Santram Mandir Rd",
    city: "Nadiad",
    state: "Gujarat",
    postalCode: "387001",
    country: "India",
    full: "Fourth Floor, Old Jayant Shah Hospital Building, 415 Center Square, Santram Mandir Rd, Nadiad, Gujarat 387001",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=415+Center+Square,+Santram+Mandir+Rd,+Nadiad,+Gujarat+387001&output=embed",
    googleMapsShareUrl:
      "https://www.google.com/maps/search/?api=1&query=415+Center+Square,+Santram+Mandir+Rd,+Nadiad,+Gujarat+387001",
  },
  contact: {
    phoneDisplay: "+91 90334 44685",
    phoneHref: "tel:+919033444685",
    whatsappNumber: "919033444685",
    email: "advbimal6776@gmail.com",
    emailHref: "mailto:advbimal6776@gmail.com",
    workingHours: "[FILL IN — e.g. Monday to Saturday, 10:30 AM – 6:30 PM]",
  },
};

const dictionaries: Record<SupportedLocale, LocaleContent> = {
  en: enContent,
};

export const defaultLocale: SupportedLocale = "en";

export function getContent(locale: SupportedLocale = defaultLocale): LocaleContent {
  return dictionaries[locale] ?? dictionaries.en;
}

export function getActiveServices(locale: SupportedLocale = defaultLocale) {
  return getContent(locale).servicesPage.services.filter((service) => service.enabled);
}

export const siteConfig = {
  defaultLocale,
  supportedLocales: ["en"] as SupportedLocale[],
  featureFlags,
  firmDetails,
  getContent,
  getActiveServices,
};

export type SupportedLocale = "en";

export interface FeatureFlags {
  enableTestimonials: boolean;
  enableFloatingWhatsApp: boolean;
  enablePromotionalSections: boolean;
}

export interface FirmDetails {
  name: string;
  shortName: string;
  professionalStatus: string;
  proprietorOrPartners: string;
  yearEstablished: string;
  domain: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    full: string;
    googleMapsEmbedUrl: string;
    googleMapsShareUrl: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    email: string;
    emailHref: string;
    workingHours: string;
  };
}

export interface NavItem {
  label: string;
  href: string;
}

export type ServiceIconName =
  | "FileText"
  | "Receipt"
  | "BookOpen"
  | "Building2"
  | "ShieldCheck"
  | "Landmark";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  icon: ServiceIconName;
  enabled: boolean;
  overview: string;
  whoNeedsIt: string[];
  processSteps: string[];
  documentsRequired: string[];
  faqs: ServiceFaq[];
}

export interface ApproachStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  qualifications: string;
  expertise: string[];
  bio: string;
  photoAlt: string;
  photoSrc?: string;
}

export interface KnowledgeArticle {
  slug: string;
  title: string;
  category: "Income Tax" | "GST" | "Compliance" | "General";
  isDraft: boolean;
  lastUpdated: string;
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  disclaimer: string;
}

export interface ResourceDocument {
  id: string;
  title: string;
  category: string;
  description: string;
  filePath: string;
  fileName: string;
  isPlaceholder: boolean;
}

export interface LocaleContent {
  locale: SupportedLocale;
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
  };
  nav: {
    items: NavItem[];
    bookConsultationLabel: string;
    callLabel: string;
    emailLabel: string;
    skipToContent: string;
  };
  home: {
    hero: {
      eyebrow: string;
      headline: string;
      subtext: string;
      primaryCta: string;
      secondaryCta: string;
    };
    intro: {
      eyebrow: string;
      heading: string;
      paragraphs: string[];
      linkText: string;
    };
    servicesSection: {
      eyebrow: string;
      heading: string;
      description: string;
      viewAllLabel: string;
      learnMoreLabel: string;
    };
    approachSection: {
      eyebrow: string;
      heading: string;
      description: string;
      steps: ApproachStep[];
    };
    faqSection: {
      eyebrow: string;
      heading: string;
      description: string;
      items: FaqItem[];
    };
    contactSection: {
      eyebrow: string;
      heading: string;
      description: string;
      ctaBook: string;
      ctaContact: string;
    };
  };
  about: {
    eyebrow: string;
    heading: string;
    introParagraphs: string[];
    facts: { label: string; value: string }[];
    visionHeading: string;
    visionText: string;
    missionHeading: string;
    missionText: string;
    valuesHeading: string;
    values: { title: string; description: string }[];
    philosophyHeading: string;
    philosophyText: string;
    founderHeading: string;
    founderProfile: {
      name: string;
      designation: string;
      qualifications: string;
      summary: string;
    };
  };
  servicesPage: {
    eyebrow: string;
    heading: string;
    description: string;
    complianceNote: string;
    services: ServiceItem[];
    detailLabels: {
      whatItIs: string;
      whoNeedsIt: string;
      howItWorks: string;
      documentsRequired: string;
      faqs: string;
      enquiryCta: string;
      backToServices: string;
    };
  };
  teamPage: {
    eyebrow: string;
    heading: string;
    description: string;
    members: TeamMember[];
  };
  knowledgePage: {
    eyebrow: string;
    heading: string;
    description: string;
    searchPlaceholder: string;
    allCategoriesLabel: string;
    draftNotice: string;
    lastUpdatedLabel: string;
    readArticleLabel: string;
    noResultsText: string;
    articles: KnowledgeArticle[];
  };
  resourcesPage: {
    eyebrow: string;
    heading: string;
    description: string;
    placeholderBanner: string;
    downloadLabel: string;
    items: ResourceDocument[];
  };
  contactPage: {
    eyebrow: string;
    heading: string;
    description: string;
    whatsappLinkLabel: string;
    formHeading: string;
    formDescription: string;
  };
  consultationPage: {
    eyebrow: string;
    heading: string;
    description: string;
    manualNotice: string;
    formHeading: string;
  };
  forms: {
    labels: {
      name: string;
      mobile: string;
      email: string;
      service: string;
      preferredDate: string;
      preferredTime: string;
      message: string;
      description: string;
      consent: string;
      submitContact: string;
      submitConsultation: string;
      submitting: string;
    };
    placeholders: {
      name: string;
      mobile: string;
      email: string;
      service: string;
      preferredTime: string;
      message: string;
      description: string;
    };
    timeSlots: string[];
    successTitle: string;
    successMessageContact: string;
    successMessageConsultation: string;
    errorGeneric: string;
  };
  legal: {
    privacy: {
      eyebrow: string;
      heading: string;
      lastUpdated: string;
      draftBadge: string;
      sections: { title: string; body: string[] }[];
    };
    disclaimer: {
      eyebrow: string;
      heading: string;
      lastUpdated: string;
      draftBadge: string;
      sections: { title: string; body: string[] }[];
    };
  };
  notFound: {
    code: string;
    heading: string;
    description: string;
    homeCta: string;
    servicesCta: string;
  };
  footer: {
    tagline: string;
    quickLinksHeading: string;
    contactHeading: string;
    legalHeading: string;
    disclaimerNote: string;
    copyright: string;
  };
}

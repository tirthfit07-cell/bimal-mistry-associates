import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ApproachSteps } from "@/components/sections/ApproachSteps";
import { ContactMapBlock } from "@/components/sections/ContactMapBlock";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { getActiveServices, getContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

const content = getContent("en");

export const metadata = buildPageMetadata({
  title: "Home",
  description: content.seo.defaultDescription,
  path: "/",
});

export default function HomePage() {
  const activeServices = getActiveServices("en");

  return (
    <>
      {/* Hero on Charcoal */}
      <section className="bg-[#151515] py-20 text-[#EDE6D6] sm:py-28">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
              {content.home.hero.eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#EDE6D6] sm:text-5xl sm:leading-[1.15]">
              {content.home.hero.headline}
            </h1>
            <GoldDivider className="mt-7" />
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#C4BCA9] sm:text-lg">
              {content.home.hero.subtext}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <LinkButton href="/services" variant="primary">
                {content.home.hero.primaryCta}
              </LinkButton>
              <LinkButton href="/book-consultation" variant="outline-dark">
                {content.home.hero.secondaryCta}
              </LinkButton>
            </div>
          </div>
        </Container>
      </section>

      {/* Firm Introduction */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <Container>
          <FadeIn>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5C21]">
                  {content.home.intro.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-2xl font-semibold leading-snug text-[#1A1A1A] sm:text-3xl">
                  {content.home.intro.heading}
                </h2>
                <GoldDivider className="mt-5" />
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#4A4A4A] lg:col-span-7">
                {content.home.intro.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#7A5C21] underline-offset-4 hover:text-[#1A1A1A] hover:underline"
                  >
                    <span>{content.home.intro.linkText}</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Services Overview Grid */}
      <section className="border-y border-[#E5DFD3] bg-[#F7F5F0] py-16 sm:py-24">
        <Container>
          <FadeIn>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5C21]">
                  {content.home.servicesSection.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1A1A1A] sm:text-3xl">
                  {content.home.servicesSection.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A] sm:text-base">
                  {content.home.servicesSection.description}
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#7A5C21] underline-offset-4 hover:text-[#1A1A1A] hover:underline"
              >
                <span>{content.home.servicesSection.viewAllLabel}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {activeServices.map((service) => (
                <ServiceCard
                  key={service.slug}
                  service={service}
                  learnMoreLabel={content.home.servicesSection.learnMoreLabel}
                />
              ))}
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Our Approach (5 factual steps) */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <Container>
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5C21]">
                {content.home.approachSection.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1A1A1A] sm:text-3xl">
                {content.home.approachSection.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A] sm:text-base">
                {content.home.approachSection.description}
              </p>
            </div>

            <div className="mt-10">
              <ApproachSteps steps={content.home.approachSection.steps} />
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* FAQ Accordion */}
      <section className="border-y border-[#E5DFD3] bg-[#F7F5F0] py-16 sm:py-24">
        <Container>
          <FadeIn>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5C21]">
                  {content.home.faqSection.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1A1A1A] sm:text-3xl">
                  {content.home.faqSection.heading}
                </h2>
                <GoldDivider className="mt-5" />
                <p className="mt-4 text-sm leading-relaxed text-[#4A4A4A] sm:text-base">
                  {content.home.faqSection.description}
                </p>
              </div>

              <div className="lg:col-span-8">
                <Accordion items={content.home.faqSection.items} />
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Contact + Map Block */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <Container>
          <FadeIn>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5C21]">
                  {content.home.contactSection.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1A1A1A] sm:text-3xl">
                  {content.home.contactSection.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A] sm:text-base">
                  {content.home.contactSection.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <LinkButton href="/book-consultation" variant="primary">
                  {content.home.contactSection.ctaBook}
                </LinkButton>
                <LinkButton href="/contact" variant="outline-light">
                  {content.home.contactSection.ctaContact}
                </LinkButton>
              </div>
            </div>

            <div className="mt-10">
              <ContactMapBlock />
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}

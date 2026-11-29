import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Container } from "@/components/ui/Container";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { getActiveServices, getContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

const content = getContent("en");

export const metadata = buildPageMetadata({
  title: "Services",
  description:
    "Explore taxation, GST, accounting & bookkeeping, business compliance, audit, and loan documentation services at Bimal Mistry & Associates.",
  path: "/services",
});

export default function ServicesPage() {
  const activeServices = getActiveServices("en");

  return (
    <>
      <section className="bg-[#151515] py-16 text-[#EDE6D6] sm:py-20">
        <Container>
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Services" }]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
            {content.servicesPage.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#EDE6D6] sm:text-4xl">
            {content.servicesPage.heading}
          </h1>
          <GoldDivider className="mt-6" />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C4BCA9]">
            {content.servicesPage.description}
          </p>
        </Container>
      </section>

      <section className="bg-[#F7F5F0] py-16 sm:py-20">
        <Container>
          <div className="mb-8 rounded-sm border border-[#C6A15B]/50 bg-[#FFFFFF] px-5 py-4 text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
            {content.servicesPage.complianceNote}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeServices.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                learnMoreLabel={content.home.servicesSection.learnMoreLabel}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

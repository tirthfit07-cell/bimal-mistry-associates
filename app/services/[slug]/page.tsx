import { ArrowLeft, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { getActiveServices, getContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getActiveServices("en").map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getActiveServices("en").find((s) => s.slug === slug);
  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found",
      description: "The requested service could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: service.title,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const content = getContent("en");
  const service = getActiveServices("en").find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const labels = content.servicesPage.detailLabels;

  return (
    <>
      {/* Header */}
      <section className="bg-[#151515] py-16 text-[#EDE6D6] sm:py-20">
        <Container>
          <Breadcrumbs
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />
          <div className="flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-[#C6A15B]/50 bg-[#1E1E1E] text-[#C6A15B] sm:inline-flex">
              <ServiceIcon name={service.icon} className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-serif text-3xl font-semibold text-[#EDE6D6] sm:text-4xl">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C4BCA9]">
                {service.shortDescription}
              </p>
            </div>
          </div>
          <GoldDivider className="mt-7" />
        </Container>
      </section>

      {/* Body */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              {/* What it is */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                  {labels.whatItIs}
                </h2>
                <GoldDivider className="my-4" />
                <p className="text-base leading-relaxed text-[#4A4A4A]">
                  {service.overview}
                </p>
              </div>

              {/* Who needs it */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                  {labels.whoNeedsIt}
                </h2>
                <GoldDivider className="my-4" />
                <ul className="space-y-3 text-sm text-[#4A4A4A] sm:text-base">
                  {service.whoNeedsIt.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 text-[#7A5C21]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                  {labels.howItWorks}
                </h2>
                <GoldDivider className="my-4" />
                <ol className="space-y-3">
                  {service.processSteps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-4 rounded-sm border border-[#E5DFD3] bg-[#F7F5F0] p-4"
                    >
                      <span className="font-serif text-lg font-semibold text-[#7A5C21]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm leading-relaxed text-[#1A1A1A] sm:text-base">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* FAQs */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                  {labels.faqs}
                </h2>
                <GoldDivider className="my-4" />
                <Accordion items={service.faqs} />
              </div>
            </div>

            {/* Sidebar: Documents & Enquiry */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-sm border border-[#E5DFD3] bg-[#F7F5F0] p-7">
                <h2 className="font-serif text-xl font-semibold text-[#1A1A1A]">
                  {labels.documentsRequired}
                </h2>
                <GoldDivider className="my-4" />
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#4A4A4A]">
                  {service.documentsRequired.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A15B]"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-sm border border-[#C6A15B]/40 bg-[#151515] p-7 text-[#EDE6D6]">
                <h2 className="font-serif text-xl font-semibold text-[#EDE6D6]">
                  Request Guidance
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#C4BCA9]">
                  Have questions about {service.title}? Send a consultation
                  request or general enquiry to our office.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <LinkButton
                    href={`/book-consultation?service=${encodeURIComponent(
                      service.title
                    )}`}
                    variant="primary"
                  >
                    {labels.enquiryCta}
                  </LinkButton>
                  <LinkButton
                    href={`/contact?service=${encodeURIComponent(
                      service.title
                    )}`}
                    variant="outline-dark"
                  >
                    Contact Office
                  </LinkButton>
                </div>
              </div>

              <div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#7A5C21] hover:text-[#1A1A1A]"
                >
                  <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                  <span>{labels.backToServices}</span>
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactMapBlock } from "@/components/sections/ContactMapBlock";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { getContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

const content = getContent("en");

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Bimal Mistry & Associates in Nadiad, Gujarat. View office address, telephone, email, working hours, map, and enquiry form.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;
  const { contactPage } = content;

  return (
    <>
      <section className="bg-[#151515] py-16 text-[#EDE6D6] sm:py-20">
        <Container>
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
            {contactPage.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#EDE6D6] sm:text-4xl">
            {contactPage.heading}
          </h1>
          <GoldDivider className="mt-6" />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C4BCA9]">
            {contactPage.description}
          </p>
        </Container>
      </section>

      <section className="bg-[#F7F5F0] py-16 sm:py-20">
        <Container>
          <ContactMapBlock
            showWhatsAppLink
            whatsappLabel={contactPage.whatsappLinkLabel}
          />
        </Container>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <Container>
          <FadeIn>
            <div className="mx-auto max-w-3xl rounded-sm border border-[#E5DFD3] bg-[#F7F5F0] p-7 sm:p-10">
              <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                {contactPage.formHeading}
              </h2>
              <GoldDivider className="my-4" />
              <p className="mb-8 text-sm leading-relaxed text-[#4A4A4A]">
                {contactPage.formDescription}
              </p>

              <EnquiryForm mode="contact" defaultService={service ?? ""} />
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}

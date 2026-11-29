import { Info } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { firmDetails, getContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

const content = getContent("en");

export const metadata = buildPageMetadata({
  title: "Book Consultation",
  description:
    "Request a consultation with Bimal Mistry & Associates in Nadiad, Gujarat. Submissions are reviewed manually for availability confirmation.",
  path: "/book-consultation",
});

interface BookConsultationProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function BookConsultationPage({
  searchParams,
}: BookConsultationProps) {
  const { service } = await searchParams;
  const { consultationPage } = content;

  return (
    <>
      <section className="bg-[#151515] py-16 text-[#EDE6D6] sm:py-20">
        <Container>
          <Breadcrumbs
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Book Consultation" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
            {consultationPage.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#EDE6D6] sm:text-4xl">
            {consultationPage.heading}
          </h1>
          <GoldDivider className="mt-6" />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C4BCA9]">
            {consultationPage.description}
          </p>
        </Container>
      </section>

      <section className="bg-[#F7F5F0] py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-7 sm:p-10 lg:col-span-8">
              <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                {consultationPage.formHeading}
              </h2>
              <GoldDivider className="my-4" />

              <div className="mb-7 flex items-start gap-3 rounded-sm border border-[#C6A15B]/50 bg-[#F7F5F0] p-4 text-xs leading-relaxed text-[#1A1A1A] sm:text-sm">
                <Info
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5C21]"
                />
                <p>{consultationPage.manualNotice}</p>
              </div>

              <EnquiryForm mode="consultation" defaultService={service ?? ""} />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-7">
                <h2 className="font-serif text-xl font-semibold text-[#1A1A1A]">
                  Direct Office Contact
                </h2>
                <GoldDivider className="my-4" />
                <div className="space-y-4 text-sm text-[#4A4A4A]">
                  <div>
                    <p className="font-semibold text-[#1A1A1A]">Address</p>
                    <p className="mt-1 leading-relaxed">
                      {firmDetails.address.full}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#1A1A1A]">Telephone</p>
                    <a
                      href={firmDetails.contact.phoneHref}
                      className="mt-1 inline-block text-[#7A5C21] hover:underline"
                    >
                      {firmDetails.contact.phoneDisplay}
                    </a>
                  </div>
                  <div>
                    <p className="font-semibold text-[#1A1A1A]">Email</p>
                    <a
                      href={firmDetails.contact.emailHref}
                      className="mt-1 inline-block break-all text-[#7A5C21] hover:underline"
                    >
                      {firmDetails.contact.email}
                    </a>
                  </div>
                  <div>
                    <p className="font-semibold text-[#1A1A1A]">
                      Working Hours
                    </p>
                    <p className="mt-1">{firmDetails.contact.workingHours}</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}

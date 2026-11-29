import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { getContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

const content = getContent("en");

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Draft Privacy Policy describing how Bimal Mistry & Associates handles contact and consultation enquiry details.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const { privacy } = content.legal;

  return (
    <>
      <section className="bg-[#151515] py-16 text-[#EDE6D6] sm:py-20">
        <Container>
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
          />
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
              {privacy.eyebrow}
            </p>
            <span className="rounded-sm border border-[#C6A15B] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#EDE6D6]">
              {privacy.draftBadge}
            </span>
          </div>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#EDE6D6] sm:text-4xl">
            {privacy.heading}
          </h1>
          <p className="mt-3 text-xs text-[#C4BCA9]">
            Last updated: {privacy.lastUpdated}
          </p>
          <GoldDivider className="mt-6" />
        </Container>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-10">
            {privacy.sections.map((section, si) => (
              <div key={`section-${si}`}>
                <h2 className="font-serif text-xl font-semibold text-[#1A1A1A] sm:text-2xl">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#4A4A4A] sm:text-base">
                  {section.body.map((para, pi) => (
                    <p key={`para-${si}-${pi}`}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

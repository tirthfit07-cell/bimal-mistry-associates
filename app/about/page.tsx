import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { getContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

const content = getContent("en");

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Bimal Mistry & Associates, our values, working philosophy, and practice overview in Nadiad, Gujarat.",
  path: "/about",
});

export default function AboutPage() {
  const { about } = content;

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#151515] py-16 text-[#EDE6D6] sm:py-20">
        <Container>
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
            {about.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#EDE6D6] sm:text-4xl">
            {about.heading}
          </h1>
          <GoldDivider className="mt-6" />
        </Container>
      </section>

      {/* Firm Introduction & Key Facts */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <Container>
          <FadeIn>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-4 text-base leading-relaxed text-[#4A4A4A] lg:col-span-7">
                {about.introParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="rounded-sm border border-[#E5DFD3] bg-[#F7F5F0] p-6 lg:col-span-5">
                <h2 className="font-serif text-lg font-semibold text-[#1A1A1A]">
                  Firm Particulars
                </h2>
                <dl className="mt-4 divide-y divide-[#E5DFD3] text-sm">
                  {about.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-4"
                    >
                      <dt className="font-medium text-[#4A4A4A]">
                        {fact.label}
                      </dt>
                      <dd className="font-semibold text-[#1A1A1A] sm:text-right">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-[#E5DFD3] bg-[#F7F5F0] py-16 sm:py-20">
        <Container>
          <FadeIn>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-8">
                <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                  {about.visionHeading}
                </h2>
                <GoldDivider className="my-4" />
                <p className="text-base leading-relaxed text-[#4A4A4A]">
                  {about.visionText}
                </p>
              </div>

              <div className="rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-8">
                <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                  {about.missionHeading}
                </h2>
                <GoldDivider className="my-4" />
                <p className="text-base leading-relaxed text-[#4A4A4A]">
                  {about.missionText}
                </p>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Core Values */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <Container>
          <FadeIn>
            <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A] sm:text-3xl">
              {about.valuesHeading}
            </h2>
            <GoldDivider className="mt-4" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {about.values.map((val) => (
                <div
                  key={val.title}
                  className="rounded-sm border border-[#E5DFD3] bg-[#F7F5F0] p-6"
                >
                  <h3 className="font-serif text-lg font-semibold text-[#1A1A1A]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A4A4A]">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Working Philosophy & Founder Profile */}
      <section className="border-t border-[#E5DFD3] bg-[#F7F5F0] py-16 sm:py-20">
        <Container>
          <FadeIn>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                  {about.philosophyHeading}
                </h2>
                <GoldDivider className="my-4" />
                <p className="text-base leading-relaxed text-[#4A4A4A]">
                  {about.philosophyText}
                </p>
              </div>

              <div className="rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-8 lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5C21]">
                  {about.founderHeading}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1A1A1A]">
                  {about.founderProfile.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#7A5C21]">
                  {about.founderProfile.designation}
                </p>
                <p className="mt-1 text-xs text-[#4A4A4A]">
                  {about.founderProfile.qualifications}
                </p>
                <GoldDivider className="my-4" />
                <p className="text-sm leading-relaxed text-[#4A4A4A]">
                  {about.founderProfile.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <LinkButton href="/team" variant="outline-light">
                    View Team Profiles
                  </LinkButton>
                  <LinkButton href="/book-consultation" variant="primary">
                    Book a Consultation
                  </LinkButton>
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}

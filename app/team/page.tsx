import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { TeamCard } from "@/components/sections/TeamCard";
import { Container } from "@/components/ui/Container";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { getContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

const content = getContent("en");

export const metadata = buildPageMetadata({
  title: "Our Team",
  description:
    "Profiles, qualifications, and practice focus areas of the team at Bimal Mistry & Associates.",
  path: "/team",
});

export default function TeamPage() {
  const { teamPage } = content;

  return (
    <>
      <section className="bg-[#151515] py-16 text-[#EDE6D6] sm:py-20">
        <Container>
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Our Team" }]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
            {teamPage.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#EDE6D6] sm:text-4xl">
            {teamPage.heading}
          </h1>
          <GoldDivider className="mt-6" />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C4BCA9]">
            {teamPage.description}
          </p>
        </Container>
      </section>

      <section className="bg-[#F7F5F0] py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {teamPage.members.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

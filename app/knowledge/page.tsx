import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { KnowledgeExplorer } from "@/components/sections/KnowledgeExplorer";
import { Container } from "@/components/ui/Container";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { getContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

const content = getContent("en");

export const metadata = buildPageMetadata({
  title: "Knowledge Centre",
  description:
    "Informational articles and guides on Indian Income Tax, GST registration, and compliance basics from Bimal Mistry & Associates.",
  path: "/knowledge",
});

export default function KnowledgePage() {
  const { knowledgePage } = content;

  return (
    <>
      <section className="bg-[#151515] py-16 text-[#EDE6D6] sm:py-20">
        <Container>
          <Breadcrumbs
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Knowledge Centre" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
            {knowledgePage.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#EDE6D6] sm:text-4xl">
            {knowledgePage.heading}
          </h1>
          <GoldDivider className="mt-6" />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C4BCA9]">
            {knowledgePage.description}
          </p>
        </Container>
      </section>

      <section className="bg-[#F7F5F0] py-16 sm:py-20">
        <Container>
          <div className="mb-8 rounded-sm border border-[#C6A15B]/50 bg-[#FFFFFF] px-5 py-4 text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
            {knowledgePage.draftNotice}
          </div>

          <KnowledgeExplorer
            articles={knowledgePage.articles}
            searchPlaceholder={knowledgePage.searchPlaceholder}
            allCategoriesLabel={knowledgePage.allCategoriesLabel}
            lastUpdatedLabel={knowledgePage.lastUpdatedLabel}
            readArticleLabel={knowledgePage.readArticleLabel}
            noResultsText={knowledgePage.noResultsText}
          />
        </Container>
      </section>
    </>
  );
}

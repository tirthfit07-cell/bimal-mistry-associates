import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { getContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getContent("en").knowledgePage.articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getContent("en").knowledgePage.articles.find(
    (a) => a.slug === slug
  );

  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      path: `/knowledge/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/knowledge/${article.slug}`,
  });
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const content = getContent("en");
  const article = content.knowledgePage.articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <section className="bg-[#151515] py-16 text-[#EDE6D6] sm:py-20">
        <Container>
          <Breadcrumbs
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Knowledge Centre", href: "/knowledge" },
              { label: article.title },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
              {article.category}
            </span>
            {article.isDraft && (
              <span className="rounded-sm border border-[#C6A15B] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#EDE6D6]">
                Draft Article
              </span>
            )}
          </div>
          <h1 className="mt-3 max-w-3xl font-serif text-3xl font-semibold leading-snug text-[#EDE6D6] sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-xs text-[#C4BCA9] sm:text-sm">
            {content.knowledgePage.lastUpdatedLabel}: {article.lastUpdated}
          </p>
          <GoldDivider className="mt-6" />
        </Container>
      </section>

      <article className="bg-[#FFFFFF] py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="text-lg leading-relaxed text-[#1A1A1A]">
              {article.summary}
            </p>

            <div className="mt-10 space-y-10">
              {article.sections.map((section, si) => (
                <section key={`section-${si}`}>
                  <h2 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-3 text-base leading-relaxed text-[#4A4A4A]">
                    {section.paragraphs.map((para, pi) => (
                      <p key={`para-${si}-${pi}`}>{para}</p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5 border-l-2 border-[#C6A15B] pl-5 text-sm leading-relaxed text-[#4A4A4A] sm:text-base">
                      {section.bullets.map((bullet, bi) => (
                        <li key={`bullet-${si}-${bi}`}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Mandatory article disclaimer */}
            <aside className="mt-12 rounded-sm border border-[#E5DFD3] bg-[#F7F5F0] p-6 text-sm leading-relaxed text-[#4A4A4A]">
              <strong className="font-semibold text-[#1A1A1A]">
                Disclaimer:
              </strong>{" "}
              {article.disclaimer}
            </aside>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DFD3] pt-8">
              <Link
                href="/knowledge"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#7A5C21] hover:text-[#1A1A1A]"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                <span>Back to Knowledge Centre</span>
              </Link>
              <LinkButton href="/book-consultation" variant="primary">
                Request Consultation
              </LinkButton>
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}

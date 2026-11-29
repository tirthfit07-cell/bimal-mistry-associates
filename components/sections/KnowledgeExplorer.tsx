"use client";

import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { KnowledgeArticle } from "@/content/types";

interface KnowledgeExplorerProps {
  articles: KnowledgeArticle[];
  searchPlaceholder: string;
  allCategoriesLabel: string;
  lastUpdatedLabel: string;
  readArticleLabel: string;
  noResultsText: string;
}

export function KnowledgeExplorer({
  articles,
  searchPlaceholder,
  allCategoriesLabel,
  lastUpdatedLabel,
  readArticleLabel,
  noResultsText,
}: KnowledgeExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return unique;
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "ALL" || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const hay =
        `${article.title} ${article.summary} ${article.category}`.toLowerCase();
      return hay.includes(q);
    });
  }, [articles, query, selectedCategory]);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "ALL"}
            onClick={() => setSelectedCategory("ALL")}
            className={`rounded-sm px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
              selectedCategory === "ALL"
                ? "bg-[#151515] text-[#EDE6D6]"
                : "border border-[#E5DFD3] bg-[#F7F5F0] text-[#1A1A1A] hover:border-[#C6A15B]"
            }`}
          >
            {allCategoriesLabel}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-sm px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                selectedCategory === cat
                  ? "bg-[#151515] text-[#EDE6D6]"
                  : "border border-[#E5DFD3] bg-[#F7F5F0] text-[#1A1A1A] hover:border-[#C6A15B]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <label htmlFor="knowledge-search" className="sr-only">
            Search articles
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A4A4A]"
          />
          <input
            id="knowledge-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-sm border border-[#E5DFD3] bg-[#F7F5F0] py-2.5 pl-9 pr-3 text-sm text-[#1A1A1A] placeholder:text-[#4A4A4A]/70 focus:border-[#C6A15B] focus:bg-[#FFFFFF]"
          />
        </div>
      </div>

      {/* Article Cards */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-10 text-center text-sm text-[#4A4A4A]">
          {noResultsText}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="flex h-full flex-col justify-between rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-7 transition-colors hover:border-[#C6A15B]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#7A5C21]">
                    {article.category}
                  </span>
                  {article.isDraft && (
                    <span className="rounded-sm border border-[#C6A15B] bg-[#F7F5F0] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
                      Draft
                    </span>
                  )}
                </div>

                <h2 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#1A1A1A]">
                  <Link
                    href={`/knowledge/${article.slug}`}
                    className="transition-colors hover:text-[#7A5C21]"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A]">
                  {article.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E5DFD3] pt-4">
                <p className="text-xs text-[#4A4A4A]">
                  {lastUpdatedLabel}: {article.lastUpdated}
                </p>
                <Link
                  href={`/knowledge/${article.slug}`}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#7A5C21] hover:text-[#1A1A1A]"
                >
                  <span>{readArticleLabel}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

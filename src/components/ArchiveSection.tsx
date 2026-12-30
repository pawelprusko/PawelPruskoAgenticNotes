import { useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import type { Article } from '../data/articles';

interface ArchiveSectionProps {
  /** All articles excluding the featured latest article, already sorted newest-first. */
  articles: Article[];
  onOpenArticle: (slug: string) => void;
}

export function ArchiveSection({ articles, onOpenArticle }: ArchiveSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const total = articles.length;
  const pageSize = SITE_CONFIG.archivePageSize;
  const previewCount = SITE_CONFIG.archivePreviewCount;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = isExpanded ? (safePage - 1) * pageSize : 0;
  const visibleArticles = isExpanded
    ? articles.slice(startIndex, startIndex + pageSize)
    : articles.slice(0, previewCount);

  const showingStart = total === 0 ? 0 : startIndex + 1;
  const showingEnd = total === 0 ? 0 : Math.min(startIndex + visibleArticles.length, total);

  const canPrev = safePage > 1;
  const canNext = safePage < totalPages;

  const handleExpand = () => {
    setIsExpanded(true);
    setCurrentPage(1);
  };

  const handleCollapse = () => {
    setIsExpanded(false);
    setCurrentPage(1);
  };

  return (
    <section
      id="archive"
      aria-labelledby="archive-section-heading"
      className="scroll-mt-20 border-t border-[#E5E5E5] py-14 sm:py-20"
    >
      <p
        id="archive-section-heading"
        className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#737373]"
      >
        02 / ARTICLES ARCHIVE
      </p>

      {total === 0 ? (
        <p className="mt-8 text-[15px] text-[#525252]">No archived articles yet.</p>
      ) : (
        <>
          <ul className="mt-8 divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
            {visibleArticles.map((article) => (
              <li key={article.id}>
                <a
                  href={`#/articles/${article.slug}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenArticle(article.slug);
                  }}
                  className="group block py-6 transition-colors duration-150 hover:bg-[#F7F7F7] sm:py-7 sm:px-3 sm:-mx-3"
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373]">
                    <time dateTime={article.isoDate}>{article.date}</time>
                    <span aria-hidden="true">·</span>
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="mt-2.5 text-balance text-xl font-medium leading-[1.35] tracking-[-0.015em] text-[#0A0A0A] underline-offset-4 transition-opacity duration-150 group-hover:underline group-hover:opacity-80 sm:text-[22px]">
                    {article.title}
                  </h3>
                </a>
              </li>
            ))}
          </ul>

          {!isExpanded ? (
            <div className="mt-8">
              <button
                type="button"
                onClick={handleExpand}
                className="inline-flex min-h-[40px] cursor-pointer items-center text-sm font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/40 underline-offset-[5px] transition-colors duration-150 hover:decoration-[#0A0A0A]"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#737373] tabular-nums">
                  SHOWING {showingStart}–{showingEnd} OF {total}
                </p>

                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em]">
                  <button
                    type="button"
                    disabled={!canPrev}
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    className={`min-h-[36px] transition-colors duration-150 whitespace-nowrap ${
                      canPrev
                        ? 'cursor-pointer text-[#0A0A0A] underline-offset-4 hover:underline'
                        : 'cursor-not-allowed text-[#A3A3A3]'
                    }`}
                  >
                    ← Prev
                  </button>
                  <span aria-hidden="true" className="text-[#D4D4D4]">
                    /
                  </span>
                  <button
                    type="button"
                    disabled={!canNext}
                    onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                    className={`min-h-[36px] transition-colors duration-150 whitespace-nowrap ${
                      canNext
                        ? 'cursor-pointer text-[#0A0A0A] underline-offset-4 hover:underline'
                        : 'cursor-not-allowed text-[#A3A3A3]'
                    }`}
                  >
                    Next →
                  </button>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleCollapse}
                  className="inline-flex min-h-[40px] cursor-pointer items-center text-sm font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/40 underline-offset-[5px] transition-colors duration-150 hover:decoration-[#0A0A0A]"
                >
                  Show Less
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}

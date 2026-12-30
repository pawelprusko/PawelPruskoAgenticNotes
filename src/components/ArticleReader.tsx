import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { Article, ContentBlock } from '../data/articles';

interface ArticleReaderProps {
  article: Article;
  newerArticle: Article | null;
  olderArticle: Article | null;
  onBackToIndex: () => void;
  onOpenArticle: (slug: string) => void;
}

function renderContentBlock(block: ContentBlock, index: number) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={index} className="text-[17px] leading-[1.78] text-[#262626]">
          {block.text}
        </p>
      );

    case 'h2':
      return (
        <h2
          key={index}
          className="pt-6 text-balance text-2xl font-semibold leading-[1.28] tracking-[-0.02em] text-[#0A0A0A] sm:text-[26px]"
        >
          {block.text}
        </h2>
      );

    case 'h3':
      return (
        <h3
          key={index}
          className="pt-3 text-balance text-lg font-semibold leading-[1.35] tracking-[-0.01em] text-[#0A0A0A] sm:text-[19px]"
        >
          {block.text}
        </h3>
      );

    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      const listStyle = block.ordered ? 'list-decimal' : 'list-disc';
      return (
        <ListTag
          key={index}
          className={`${listStyle} space-y-2.5 pl-6 text-[17px] leading-[1.72] text-[#262626] marker:text-[#737373]`}
        >
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex} className="pl-1">
              {item}
            </li>
          ))}
        </ListTag>
      );
    }

    case 'blockquote':
      return (
        <figure key={index} className="my-2 border-l-2 border-[#0A0A0A] pl-6 py-1">
          <blockquote className="text-[19px] font-normal leading-[1.6] tracking-[-0.01em] text-[#0A0A0A]">
            “{block.text}”
          </blockquote>
          {block.citation && (
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373]">
              {block.citation}
            </figcaption>
          )}
        </figure>
      );

    case 'callout':
      return (
        <aside
          key={index}
          className="my-2 border border-[#E5E5E5] bg-[#F7F7F7] px-6 py-5 sm:px-7 sm:py-6"
        >
          {block.label && (
            <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#737373]">
              {block.label}
            </p>
          )}
          <p className="text-[16px] leading-[1.7] text-[#262626]">{block.text}</p>
        </aside>
      );

    default:
      return null;
  }
}

export function ArticleReader({
  article,
  newerArticle,
  olderArticle,
  onBackToIndex,
  onOpenArticle,
}: ArticleReaderProps) {
  const tagsLine =
    article.tags && article.tags.length > 0 ? article.tags : [article.category];

  return (
    <article className="mx-auto max-w-[68ch] px-6 py-12 sm:px-8 sm:py-16">
      <div>
        <a
          href="#/"
          onClick={(event) => {
            event.preventDefault();
            onBackToIndex();
          }}
          className="group inline-flex min-h-[40px] items-center gap-2 text-sm text-[#525252] transition-colors duration-150 hover:text-[#0A0A0A]"
        >
          <ArrowLeft
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
            strokeWidth={1.5}
          />
          <span>Back to all articles</span>
        </a>
      </div>

      <header className="mt-10 border-b border-[#E5E5E5] pb-10 sm:mt-12 sm:pb-12">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373]">
          <time dateTime={article.isoDate}>{article.date}</time>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
          {tagsLine.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-2.5">
              <span aria-hidden="true">·</span>
              <span>{tag}</span>
            </span>
          ))}
        </div>

        <h1 className="mt-5 text-balance text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-[#0A0A0A] sm:text-[42px]">
          {article.title}
        </h1>

        <p className="mt-6 text-[18px] font-light leading-[1.65] text-[#525252] sm:text-[20px]">
          {article.excerpt}
        </p>

        {article.coverImage && (
          <div className="mt-8 overflow-hidden border border-[#E5E5E5] bg-[#F7F7F7]">
            <img
              src={article.coverImage}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover grayscale"
            />
          </div>
        )}
      </header>

      <div className="space-y-6 py-10 sm:space-y-7 sm:py-12">
        {article.content.map((block, index) => renderContentBlock(block, index))}
      </div>

      <div className="border-t border-[#E5E5E5] pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a
            href="#/"
            onClick={(event) => {
              event.preventDefault();
              onBackToIndex();
            }}
            className="group inline-flex min-h-[40px] items-center gap-2 text-sm text-[#525252] transition-colors duration-150 hover:text-[#0A0A0A]"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
              strokeWidth={1.5}
            />
            <span>Back to all articles</span>
          </a>

          <div className="flex flex-wrap items-center gap-5 text-sm text-[#525252]">
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 underline decoration-[#D4D4D4] underline-offset-4 transition-colors duration-150 hover:text-[#0A0A0A] hover:decoration-[#0A0A0A] whitespace-nowrap"
            >
              <span>Discuss on LinkedIn</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
            <a
              href={SITE_CONFIG.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 underline decoration-[#D4D4D4] underline-offset-4 transition-colors duration-150 hover:text-[#0A0A0A] hover:decoration-[#0A0A0A] whitespace-nowrap"
            >
              <span>Portfolio</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {(newerArticle || olderArticle) && (
          <nav
            aria-label="Article navigation"
            className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E5E5E5] pt-8 sm:grid-cols-2"
          >
            <div>
              {newerArticle && (
                <a
                  href={`#/articles/${newerArticle.slug}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenArticle(newerArticle.slug);
                  }}
                  className="group block"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373]">
                    <ArrowLeft aria-hidden="true" className="h-3 w-3" strokeWidth={1.5} />
                    <span>Newer Article</span>
                  </span>
                  <p className="mt-2 text-base font-medium leading-snug text-[#0A0A0A] underline-offset-4 transition-opacity duration-150 group-hover:underline group-hover:opacity-75">
                    {newerArticle.title}
                  </p>
                </a>
              )}
            </div>

            <div className="sm:text-right">
              {olderArticle && (
                <a
                  href={`#/articles/${olderArticle.slug}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenArticle(olderArticle.slug);
                  }}
                  className="group block"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373] sm:justify-end">
                    <span>Older Article</span>
                    <ArrowRight aria-hidden="true" className="h-3 w-3" strokeWidth={1.5} />
                  </span>
                  <p className="mt-2 text-base font-medium leading-snug text-[#0A0A0A] underline-offset-4 transition-opacity duration-150 group-hover:underline group-hover:opacity-75">
                    {olderArticle.title}
                  </p>
                </a>
              )}
            </div>
          </nav>
        )}
      </div>
    </article>
  );
}

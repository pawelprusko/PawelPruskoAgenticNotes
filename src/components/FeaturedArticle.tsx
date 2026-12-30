import { ArrowRight } from 'lucide-react';
import type { Article } from '../data/articles';

interface FeaturedArticleProps {
  article: Article;
  onOpenArticle: (slug: string) => void;
}

export function FeaturedArticle({ article, onOpenArticle }: FeaturedArticleProps) {
  return (
    <section
      aria-labelledby="featured-section-heading"
      className="border-t border-[#E5E5E5] py-14 sm:py-20"
    >
      <p
        id="featured-section-heading"
        className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#737373]"
      >
        01 / LATEST
      </p>

      <article className="mt-8 sm:mt-10">
        {article.coverImage && (
          <div className="mb-8 overflow-hidden border border-[#E5E5E5] bg-[#F7F7F7]">
            <img
              src={article.coverImage}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover grayscale"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373]">
          <time dateTime={article.isoDate}>{article.date}</time>
          <span aria-hidden="true">·</span>
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>

        <h2 className="mt-4 max-w-3xl text-balance text-3xl font-semibold leading-[1.16] tracking-[-0.025em] text-[#0A0A0A] sm:text-[40px]">
          <a
            href={`#/articles/${article.slug}`}
            onClick={(event) => {
              event.preventDefault();
              onOpenArticle(article.slug);
            }}
            className="transition-opacity duration-150 hover:opacity-75"
          >
            {article.title}
          </a>
        </h2>

        <p className="mt-5 max-w-[65ch] text-[17px] font-normal leading-[1.68] text-[#525252]">
          {article.excerpt}
        </p>

        <div className="mt-8">
          <a
            href={`#/articles/${article.slug}`}
            onClick={(event) => {
              event.preventDefault();
              onOpenArticle(article.slug);
            }}
            className="group inline-flex min-h-[40px] items-center gap-2 text-[15px] font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/40 underline-offset-[6px] transition-colors duration-150 hover:decoration-[#0A0A0A]"
          >
            <span>Read Article</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </article>
    </section>
  );
}

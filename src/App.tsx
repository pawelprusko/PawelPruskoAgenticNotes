/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArchiveSection } from './components/ArchiveSection';
import { ArticleReader } from './components/ArticleReader';
import { ContactSection } from './components/ContactSection';
import { FeaturedArticle } from './components/FeaturedArticle';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PortfolioBridge } from './components/PortfolioBridge';
import { SITE_CONFIG } from './config/site';
import { getSortedArticles } from './data/articles';

const BASE_TITLE = `${SITE_CONFIG.authorName} — ${SITE_CONFIG.publicationName}`;

function parseSlugFromHash(hash: string): string | null {
  const normalized = hash.replace(/^#/, '');
  const match = normalized.match(/^\/articles\/([^/?#]+)\/?$/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export default function App() {
  const sortedArticles = useMemo(() => getSortedArticles(), []);
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    parseSlugFromHash(window.location.hash),
  );
  const [readingProgress, setReadingProgress] = useState<number>(0);

  const activeArticleIndex = useMemo(() => {
    if (!activeSlug) return -1;
    return sortedArticles.findIndex((article) => article.slug === activeSlug);
  }, [activeSlug, sortedArticles]);

  const activeArticle =
    activeArticleIndex >= 0 ? sortedArticles[activeArticleIndex] : null;
  const newerArticle =
    activeArticleIndex > 0 ? sortedArticles[activeArticleIndex - 1] : null;
  const olderArticle =
    activeArticleIndex >= 0 && activeArticleIndex < sortedArticles.length - 1
      ? sortedArticles[activeArticleIndex + 1]
      : null;

  const featuredArticle = sortedArticles[0] ?? null;
  const archivedArticles = useMemo(() => sortedArticles.slice(1), [sortedArticles]);

  useEffect(() => {
    const handleHashChange = () => {
      const nextSlug = parseSlugFromHash(window.location.hash);
      setActiveSlug(nextSlug);
      if (nextSlug) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (activeArticle) {
      document.title = `${activeArticle.title} — ${SITE_CONFIG.authorName}`;
    } else {
      document.title = BASE_TITLE;
    }
  }, [activeArticle]);

  useEffect(() => {
    if (!activeArticle) {
      setReadingProgress(0);
      return;
    }

    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setReadingProgress(0);
        return;
      }
      const next = Math.min(1, Math.max(0, window.scrollY / scrollable));
      setReadingProgress(next);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [activeArticle]);

  const openArticle = useCallback((slug: string) => {
    window.location.hash = `/articles/${encodeURIComponent(slug)}`;
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateHome = useCallback(() => {
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setActiveSlug(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateSection = useCallback(
    (sectionId: 'archive' | 'contact') => {
      const scrollToTarget = () => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (activeSlug !== null) {
        if (window.location.hash) {
          window.history.pushState(null, '', window.location.pathname + window.location.search);
        }
        setActiveSlug(null);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(scrollToTarget);
        });
      } else {
        scrollToTarget();
      }
    },
    [activeSlug],
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0A0A0A]">
      <Header
        onNavigateHome={navigateHome}
        onNavigateSection={navigateSection}
        readingProgress={activeArticle ? readingProgress : null}
      />

      <main className="flex-1">
        {activeSlug !== null ? (
          activeArticle ? (
            <ArticleReader
              article={activeArticle}
              newerArticle={newerArticle}
              olderArticle={olderArticle}
              onBackToIndex={navigateHome}
              onOpenArticle={openArticle}
            />
          ) : (
            <section className="mx-auto max-w-[68ch] px-6 py-24 sm:px-8">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#737373]">
                NOT FOUND
              </p>
              <h1 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                Article not found
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-[#525252]">
                The essay you are looking for may have moved or been renamed.
              </p>
              <button
                type="button"
                onClick={navigateHome}
                className="mt-8 inline-flex min-h-[40px] cursor-pointer items-center text-sm font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/40 underline-offset-[6px] transition-colors duration-150 hover:decoration-[#0A0A0A]"
              >
                ← Back to all articles
              </button>
            </section>
          )
        ) : (
          <div className="mx-auto max-w-4xl px-6 sm:px-8">
            <section className="pb-14 pt-16 sm:pb-20 sm:pt-24">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#737373]">
                PERSPECTIVES
              </p>
              <h1 className="mt-6 max-w-3xl text-balance text-2xl font-light leading-[1.42] tracking-[-0.018em] text-[#0A0A0A] sm:text-[32px] sm:leading-[1.38]">
                Essays on Agentic Experience Design through a UX lens—how to make non-deterministic, data-complex AI products clear, controllable, and trustworthy.
              </h1>
            </section>

            {featuredArticle && (
              <FeaturedArticle article={featuredArticle} onOpenArticle={openArticle} />
            )}

            <ArchiveSection articles={archivedArticles} onOpenArticle={openArticle} />

            <PortfolioBridge />

            <ContactSection />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

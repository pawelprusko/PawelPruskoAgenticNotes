import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function PortfolioBridge() {
  return (
    <section
      aria-labelledby="portfolio-bridge-heading"
      className="border-t border-[#E5E5E5] py-12 sm:py-16"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p
            id="portfolio-bridge-heading"
            className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#737373]"
          >
            PORTFOLIO &amp; CV
          </p>
          <p className="mt-3 text-[16px] font-normal leading-relaxed text-[#525252]">
            Looking for hands-on product work, case studies, or my CV?
          </p>
        </div>

        <a
          href={SITE_CONFIG.portfolioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-[15px] font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/40 underline-offset-[6px] transition-colors duration-150 hover:decoration-[#0A0A0A] whitespace-nowrap"
        >
          <span>View UX, Data &amp; Agentic AI Portfolio</span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.5}
          />
        </a>
      </div>
    </section>
  );
}

import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E5E5] bg-white">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-6 py-10 text-sm text-[#737373] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="tabular-nums">
          {SITE_CONFIG.authorName} © {currentYear}
        </p>

        <a
          href={SITE_CONFIG.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center gap-1 text-[#525252] underline-offset-4 transition-colors duration-150 hover:text-[#0A0A0A] hover:underline whitespace-nowrap"
        >
          <span>LinkedIn</span>
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
        </a>
      </div>
    </footer>
  );
}

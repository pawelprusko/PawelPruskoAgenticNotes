import { SITE_CONFIG } from '../config/site';

interface HeaderProps {
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: 'archive' | 'contact') => void;
  readingProgress?: number | null;
}

export function Header({
  onNavigateHome,
  onNavigateSection,
  readingProgress = null,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E5] bg-white">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-6 px-6 sm:px-8">
        <a
          href="#/"
          onClick={(event) => {
            event.preventDefault();
            onNavigateHome();
          }}
          className="min-w-0 truncate text-[15px] leading-none tracking-[-0.01em] text-[#0A0A0A] transition-opacity duration-150 hover:opacity-70 whitespace-nowrap"
        >
          <span className="font-semibold">{SITE_CONFIG.authorName}</span>
          <span className="hidden font-normal text-[#737373] sm:inline">
            {' '}
            / {SITE_CONFIG.publicationName}
          </span>
        </a>

        <nav aria-label="Primary" className="flex shrink-0 items-center gap-6 sm:gap-8">
          <a
            href="#archive"
            onClick={(event) => {
              event.preventDefault();
              onNavigateSection('archive');
            }}
            className="text-sm font-normal text-[#525252] underline-offset-4 transition-colors duration-150 hover:text-[#0A0A0A] hover:underline whitespace-nowrap shrink-0"
          >
            Archive
          </a>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              onNavigateSection('contact');
            }}
            className="text-sm font-normal text-[#525252] underline-offset-4 transition-colors duration-150 hover:text-[#0A0A0A] hover:underline whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>
      </div>

      {readingProgress !== null && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1px] bg-transparent"
        >
          <div
            className="h-full origin-left bg-[#0A0A0A] will-change-transform"
            style={{ transform: `scaleX(${readingProgress})` }}
          />
        </div>
      )}
    </header>
  );
}
